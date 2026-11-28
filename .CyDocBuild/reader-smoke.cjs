'use strict'
// Exercise the actual offline export and native helper without displaying windows.
const { app, BrowserWindow, nativeTheme, session } = require('electron')
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { unzipSync } = require('fflate')
const { createHelp } = require('../electron/help.cjs')
const root = path.resolve(__dirname, '..')
const output = path.join(__dirname, 'internal/reader-smoke')
fs.mkdirSync(output, {recursive: true})
const run = fs.mkdtempSync(path.join(output, 'run-'))
app.getAppPath = () => root
app.setPath('userData', path.join(run, 'profile'))
app.disableHardwareAcceleration()
app.on('window-all-closed', () => {})
const windows = [], errors = [], network = []
const resultFile = path.join(output, 'result.json')
class HiddenWindow extends BrowserWindow {
  constructor(options) {
    super({...options, show: false, backgroundThrottling: false})
    windows.push(this)
    this.webContents.on('console-message', event => {
      if (event.level === 'error' && !event.message.includes('Autofill.')) errors.push(event.message)
    })
    this.webContents.on('render-process-gone', (_event, detail) => errors.push(detail.reason))
  }
}
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
async function until(check, label) {
  for (let i = 0; i < 120; i++) {
    if (await check()) return
    await pause(50)
  }
  throw new Error('Timeout: ' + label)
}
const evaluate = (win, code) => win.webContents.executeJavaScript('{' + code + '\n}', true)
  .catch(error => { throw new Error(code + ': ' + error.message) })
async function escape(win) {
  win.webContents.sendInputEvent({type:'keyDown', keyCode:'Escape'})
  win.webContents.sendInputEvent({type:'keyUp', keyCode:'Escape'})
  await pause(50)
}
function offline(s) {
  s.enableNetworkEmulation({offline: true})
  s.webRequest.onBeforeRequest((details, callback) => {
    const remote = !['file:', 'data:', 'blob:'].includes(new URL(details.url).protocol)
    if (remote) network.push(details.url)
    callback({cancel: remote})
  })
}
const timer = setTimeout(() => {
  fs.writeFileSync(resultFile, JSON.stringify({ok:false, error:'Timeout', run}, null, 2))
  app.exit(2)
}, 60000)

app.whenReady().then(async () => {
  try {
    process.chdir(root)
    offline(session.defaultSession)
    offline(session.fromPartition('persist:cymd-help'))
    const { createLink } = await import('cydoc')
    const manifest = JSON.parse(fs.readFileSync('Documentation/DocData/manifest.json', 'utf8'))
    let locale = 'fr'
    const native = createHelp({app, BrowserWindow:HiddenWindow, nativeTheme,
      session, shell:{openExternal:() => {throw new Error('Unexpected external link')}}, getLanguage:() => locale})
    await native.open('overview')
    const help = windows[0]
    await until(() => evaluate(help, 'document.documentElement.lang === "fr" && !!document.querySelector(".step-result")'), 'native help')
    assert.equal(new URL(help.webContents.getURL()).protocol, 'file:')
    await native.open('split')
    await until(() => evaluate(help, 'location.hash === "#/fr/editing/split" && !!document.getElementById("split")'), 'native contextual route')
    locale = 'en'
    await native.open('interface')
    await until(() => evaluate(help, 'document.querySelector(".zoom-value")?.textContent === "120%"'), 'native media route')
    assert.equal(windows.length, 1, 'native helper reuses the help window')
    assert.equal(await evaluate(help, 'typeof window.cymdNative + ":" + typeof require'), 'undefined:undefined')

    // Extract into a real path with spaces, accents and # to exercise URL encoding.
    const extracted = path.join(run, 'épreuve #1', 'Documentation')
    for (const [name, bytes] of Object.entries(unzipSync(fs.readFileSync('public/CyMD-help.zip')))) {
      const target = path.resolve(extracted, name)
      assert.ok(target.startsWith(extracted + path.sep))
      fs.mkdirSync(path.dirname(target), {recursive:true})
      fs.writeFileSync(target, bytes)
    }
    const base = pathToFileURL(path.join(extracted, 'Documentation.html')).href
    const reader = new HiddenWindow({width:1180,height:900,webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false}})
    await reader.loadURL(createLink({locale:'en',pageId:'overview'}, base))
    async function page(id, lang = 'en', anchor) {
      const route = createLink({locale:lang,pageId:id,anchor})
      await evaluate(reader, 'location.hash=' + JSON.stringify(route))
      const title = manifest.pages.find(p => p.id === id && p.locale === lang).title
      await until(() => evaluate(reader, 'document.documentElement.lang===' + JSON.stringify(lang) + ' && document.querySelector("h1")?.textContent===' + JSON.stringify(title)), lang + '/' + id)
      await pause(30)
    }
    let pages = 0, diagrams = 0
    for (const lang of ['en','fr']) {
      for (const entry of manifest.pages.filter(p => p.locale === lang)) {
        await page(entry.id, lang)
        pages++
        assert.ok(await evaluate(reader, 'document.documentElement.scrollWidth <= innerWidth + 1'), 'desktop overflow: ' + entry.id)
        if (entry.html.includes('data-cydoc-module="image"')) {
          await evaluate(reader, 'document.querySelector("[data-cydoc-id]").scrollIntoView()')
          await evaluate(reader, 'for (const img of document.querySelectorAll(".cy-image img")) img.loading="eager"')
          await until(() => evaluate(reader, '[...document.querySelectorAll(".cy-image img")].length > 0 && [...document.querySelectorAll(".cy-image img")].every(img => img.naturalWidth > 0)'), 'local images')
        }
        if (entry.html.includes('class="diagram"')) {
          diagrams++
          assert.ok(await evaluate(reader, 'document.querySelector(".diagram-description")?.textContent.length > 40'), 'diagram text alternative')
          await evaluate(reader, 'document.querySelector(".diagram-expand").focus(); document.querySelector(".diagram-expand").click()')
          assert.ok(await evaluate(reader, '!!document.querySelector(".diagram-dialog[open] svg") && !document.fullscreenElement'))
          await escape(reader)
          await until(() => evaluate(reader, '!document.querySelector(".diagram-dialog[open]") && document.activeElement.matches(".diagram-expand")'), 'diagram Escape and focus')
        }
        if (['overview','example','documents','integration','troubleshooting'].includes(entry.id)) {
          await evaluate(reader, 'window.scrollTo(0,0)')
          await evaluate(reader, 'new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')
          await pause(150)
          fs.writeFileSync(path.join(output, entry.id + '-' + lang + '.png'), (await reader.webContents.capturePage()).toPNG())
        }
      }
    }
    assert.equal(diagrams, 6)
    await page('overview')
    assert.equal(await evaluate(reader, 'document.querySelectorAll(".step-result").length'), 4)
    assert.ok(await evaluate(reader, '!document.querySelector(".pagination-previous")'))
    await evaluate(reader, 'document.querySelector(".pagination-next").click()')
    await until(() => evaluate(reader, 'location.hash === "#/en/example" && !!document.getElementById("tutorial")'), 'learning path')
    assert.equal(await evaluate(reader, 'document.querySelectorAll(".step-result").length'), 4)
    await page('editing', 'en', 'split')
    await evaluate(reader, 'const s=document.querySelector(".locale-control select"); s.value="fr"; s.dispatchEvent(new Event("change",{bubbles:true}))')
    await until(() => evaluate(reader, 'location.hash === "#/fr/editing/split" && document.documentElement.lang === "fr"'), 'language keeps anchor')
    await page('overview')
    await evaluate(reader, 'document.querySelector("[data-cydoc-id=interface]").scrollIntoView()')
    await until(() => evaluate(reader, '!!document.querySelector(".cy-image img")?.naturalWidth'), 'screenshot loaded')
    await evaluate(reader, 'document.querySelector("[data-action=in]").click(); document.querySelector("[data-action=expand]").click()')
    assert.ok(await evaluate(reader, '!!document.querySelector(".media-expanded") && !document.fullscreenElement'))
    await escape(reader)
    await until(() => evaluate(reader, '!document.querySelector(".media-expanded")'), 'image Escape')

    for (const lang of ['en','fr']) {
      await page('overview', lang)
      reader.webContents.sendInputEvent({type:'keyDown',keyCode:'k',modifiers:['control']})
      reader.webContents.sendInputEvent({type:'keyUp',keyCode:'k',modifiers:['control']})
      await until(() => evaluate(reader, '!!document.querySelector(".search-dialog[open]")'), 'Ctrl+K')
      await evaluate(reader, 'const q=document.querySelector(".search-dialog input"); q.value="pixels"; q.dispatchEvent(new Event("input",{bubbles:true})); const f=document.querySelector("[data-search-kind]"); f.value="guide"; f.dispatchEvent(new Event("change",{bubbles:true}))')
      await until(() => evaluate(reader, '!!document.querySelector(".search-results a[href$=images]")'), 'filtered illustrated guide search')
      await evaluate(reader, 'document.querySelector(".search-results a[href$=images]").click()')
      await until(() => evaluate(reader, 'location.hash.includes("/media/")'), 'search result section link')
      await escape(reader)
    }
    await page('overview')
    for (const theme of ['light','dark','contrast']) {
      await evaluate(reader, 'document.querySelector(".theme-picker").open=true; document.querySelector("[data-set-theme=' + theme + ']").click(); document.querySelector(".theme-picker").open=false')
      assert.ok(await evaluate(reader, '!!document.querySelector("[data-theme=' + theme + ']")'))
    }
    await evaluate(reader, 'document.querySelector("[data-bookmark]").click(); document.querySelector("[data-personal]").click()')
    assert.ok(await evaluate(reader, 'document.querySelector(".personal-dialog[open]")?.textContent.includes("Welcome to CyMD")'))
    await evaluate(reader, 'document.querySelector("[data-personal-close]").click()')
    for (const lang of ['en','fr']) {
      reader.setContentSize(680,820)
      await page('example',lang,'tutorial')
      assert.ok(await evaluate(reader, 'document.documentElement.scrollWidth <= innerWidth + 1'), 'narrow tutorial')
      await evaluate(reader, 'document.querySelector(".step-troubleshooting").open=true')
      fs.writeFileSync(path.join(output, 'narrow-' + lang + '.png'), (await reader.webContents.capturePage()).toPNG())
    }

    // Exercise the browser/plugin help button and F1 in the built application.
    const web = new HiddenWindow({width:1100,height:850,webPreferences:{sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false}})
    await web.loadFile(path.join(root,'dist/index.html'))
    await until(() => evaluate(web, '!!document.querySelector(".cm-content")'), 'web editor ready')
    await evaluate(web, '[...document.querySelectorAll("button")].find(b => b.getAttribute("aria-label") === "Documentation (F1)").click()')
    await until(() => evaluate(web, '!!document.querySelector(".help-dialog[open]")'), 'web help button')
    await until(() => web.webContents.mainFrame.frames.some(f => f.url.includes('/Documentation/Documentation.html')), 'web help frame')
    const frame = web.webContents.mainFrame.frames.find(f => f.url.includes('/Documentation/Documentation.html'))
    await until(() => frame.executeJavaScript('!!document.querySelector("h1") && !!document.querySelector(".step-result")'), 'web reader')
    assert.ok(await evaluate(web, 'document.querySelector(".help-dialog-bar a").href.endsWith("/CyMD-help.zip")'))
    await evaluate(web, 'document.querySelector(".help-dialog-bar button").click(); window.dispatchEvent(new KeyboardEvent("keydown",{key:"F1",bubbles:true,cancelable:true}))')
    await until(() => evaluate(web, '!!document.querySelector(".help-dialog[open]")'), 'web F1')
    assert.ok(windows.every(win => !win.isVisible()), 'all windows stay hidden')
    assert.deepEqual(errors, [])
    assert.deepEqual(network, [])
    const result = {ok:true,pages,diagrams,offline:true,fileUrl:true,encodedPath:true,nativeContext:true,mediaState:true,learningPath:true,languageAnchor:true,searchSections:true,filteredGuideSearch:true,diagramEscapeFocus:true,imageZoom:true,mySpace:true,themes:true,narrow:true,webHelp:true,f1:true,hidden:true,run}
    fs.writeFileSync(resultFile,JSON.stringify(result,null,2))
    console.log('Offline reader: ' + pages + ' pages, ' + diagrams + ' diagrams; native/web help, EN/FR, search, learning path and media verified in hidden windows.')
    clearTimeout(timer)
    for (const win of windows) if (!win.isDestroyed()) win.destroy()
    app.exit(0)
  } catch (error) {
    fs.writeFileSync(resultFile,JSON.stringify({ok:false,error:String(error.stack),errors,network,run},null,2))
    console.error(error)
    clearTimeout(timer)
    app.exit(1)
  }
})

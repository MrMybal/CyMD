// Opt-in real-engine acceptance test. All application data, receipts and releases
// are isolated by CyInstaller's documented sandbox. Never publish these fixtures.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import assert from 'node:assert/strict'
const require = createRequire(import.meta.url)
const asar = require('@electron/asar')
const cli = process.env.CYINSTALLER_CLI
assert.ok(cli, 'Set CYINSTALLER_CLI to the verified engine')
const base = resolve(process.env.CYINSTALLER_TEST_RELEASE || 'release/0.1.8/win-x64')
const root = resolve('output/cyinstaller-acceptance-' + Date.now())
mkdirSync(root, { recursive: true })
const sandbox = join(root, 'sandbox'), feed = join(root, 'feed')
const installDir = join(sandbox, 'LocalAppData/Programs/CyMD-CyInstaller')
const env = { ...process.env, CYI_SANDBOX: sandbox, CYI_RELEASES_DIR: feed }
const results = []
function run(file, args, allowed=[0], extra={}) {
  const r = spawnSync(file, args, { env: { ...env, ...extra }, encoding:'utf8', windowsHide:true, timeout:180000 })
  if (r.error) throw r.error
  const events = (r.stdout || '').split(/\r?\n/).flatMap(line=>{try{return [JSON.parse(line)]}catch{return []}})
  const result = events.filter(x=>x.type==='result').at(-1)
  results.push({command:args,code:r.status,result})
  writeFileSync(join(root,'results.json'),JSON.stringify(results,null,2))
  assert.ok(allowed.includes(r.status), JSON.stringify({file,args:args,status:r.status,stdout:r.stdout,stderr:r.stderr}))
  return result
}
const setup=join(base,'CyMD-0.1.8-win-x64-setup.exe')
assert.ok(existsSync(setup))
const occupied=join(sandbox,'occupied');mkdirSync(occupied,{recursive:true})
writeFileSync(join(occupied,'keep.txt'),'untouched')
run(setup,['--silent','--scope','user','--dir',occupied],[1,2,3])
assert.equal(readFileSync(join(occupied,'keep.txt'),'utf8'),'untouched')
const config=join(sandbox,'AppData/cymd');mkdirSync(config,{recursive:true})
writeFileSync(join(config,'language.json'),'{"language":"fr"}')
const document=join(sandbox,'Documents/project.md');mkdirSync(join(sandbox,'Documents'),{recursive:true})
writeFileSync(document, '# Projet de test / Test project\n\n- [ ] Conserver les documents personnels\n\n**Markdown** et image locale : ![CyMD](logo.png)\n')
cpSync('public/logo.png',join(sandbox,'Documents/logo.png'))
const originalDoc=readFileSync(document)
run(setup,['--silent','--scope','user','--dir',installDir])
const engine=join(installDir,'_cyinstall/cyinstall.exe')
assert.ok(existsSync(engine) && existsSync(join(installDir,'_cyinstall/cyinstall-ui.exe')))
assert.equal(JSON.parse(readFileSync(join(installDir,'_cyinstall/app-install.json'))).app_id,'fr.cyberalien.cymd')
run(engine,['--json','verify'])
run(engine,['--json','startup'])
run(engine,['--json','confirm'])
// A second complete CyMD payload, with only test version/profile instrumentation.
const payload=join(root,'payload-next')
cpSync('release/win-unpacked',payload,{recursive:true})
const appSource=join(root,'app-next')
asar.extractAll(join(payload,'resources/app.asar'),appSource)
const pkg=JSON.parse(readFileSync(join(appSource,'package.json'),'utf8'))
pkg.version='0.1.9'
writeFileSync(join(appSource,'package.json'),JSON.stringify(pkg,null,2))
const entry=join(appSource,'electron/main.cjs')
const harness = [
  "const acceptanceElectron = require('electron')",
  "const acceptanceFs = require('node:fs')",
  "acceptanceElectron.app.on('browser-window-created',(_event,win)=>win.hide())",
  "if (!process.env.CYMD_ACCEPTANCE_PROFILE) throw new Error('Test-only payload')",
  "acceptanceElectron.app.setPath('userData', process.env.CYMD_ACCEPTANCE_PROFILE)",
  "const acceptanceUpdates = require('./updates.cjs')",
  "const acceptanceCreate = acceptanceUpdates.createUpdates",
  "acceptanceUpdates.createUpdates = options => {",
  " const service = acceptanceCreate(options), confirm = service.confirm",
  " service.confirm = async () => { await confirm();",
  "  acceptanceFs.writeFileSync(process.env.CYMD_ACCEPTANCE_LOG, JSON.stringify({version:acceptanceElectron.app.getVersion(),language:options.getLanguage(),argv:process.argv}));",
  "  acceptanceElectron.app.quit()",
  " }; return service",
  "}",
].join('\n')+'\n'
writeFileSync(entry,harness+readFileSync(entry,'utf8'))
await asar.createPackage(appSource,join(payload,'resources/app.asar'))
// Let the archive output stream close before the native packer opens it.
await new Promise(resolve => setTimeout(resolve, 100))
const manifest=resolve('.cyinstaller/cyinstaller.json')
const changelog=join(root,'CHANGELOG.md')
writeFileSync(changelog,'# Acceptance fixture — never publish\n\n## [0.1.9] - 2026-11-26\n<!-- cyinstaller: severity=recommended -->\n\n### Changed\n- Test-only next version of the full CyMD payload.\n')
const next=join(feed,'MrMybal/CyMD/v0.1.9')
run(cli,['release','--manifest',manifest,'--changelog',changelog,'--app-dir',payload,'--version','0.1.9',
  '--platform','win-x64','--out',next,'--previous',join(base,'update.json'),'--no-websetup'])
// GitHub mode rejects payload corruption by SHA-256, without a signature file.
const updateFile=join(next,'update.json')
const nextUpdate=JSON.parse(readFileSync(updateFile,'utf8'))
const payloadFile=join(next,nextUpdate.assets['win-x64'].payload.file)
const originalPayload=readFileSync(payloadFile), damaged=Buffer.from(originalPayload)
damaged[damaged.length-1]^=1
writeFileSync(payloadFile,damaged)
run(engine,['--json','check'],[100])
run(engine,['--json','update','--download-only'],[4])
writeFileSync(payloadFile,originalPayload)
run(engine,['--json','check'],[100])
run(engine,['--json','update','--download-only'],[102])
run(engine,['--json','check'],[102])
run(engine,['--json','update','--apply'])
assert.equal(JSON.parse(readFileSync(join(installDir,'_cyinstall/app-install.json'))).version,'0.1.9')
run(engine,['--json','verify'])
for(let i=0;i<3;i++)run(engine,['--json','startup'])
run(engine,['--json','startup'],[103])
run(engine,['--json','rollback'])
assert.equal(JSON.parse(readFileSync(join(installDir,'_cyinstall/app-install.json'))).version,'0.1.8')
run(engine,['--json','verify'])
// Apply again with real relaunch; the test-only bootstrap isolates Electron's profile.
const profile=config
const log=join(root,'relaunch.json')
run(engine,['--json','update','--apply','--relaunch'],[0],{
  CYMD_ACCEPTANCE_PROFILE:profile,CYMD_ACCEPTANCE_LOG:log })
for(let i=0;i<1200 && !existsSync(log);i++)await new Promise(r=>setTimeout(r,100))
assert.ok(existsSync(log),'CyMD did not complete real renderer startup / confirmation')
const relaunch=JSON.parse(readFileSync(log))
assert.equal(relaunch.version,'0.1.9')
assert.equal(relaunch.language,'fr')
assert.ok(relaunch.argv.some(x=>x.startsWith('--cy-updated-from')))
assert.equal(run(engine,['--json','startup']).status,'ok')
assert.deepEqual(readFileSync(document),originalDoc)
assert.equal(readFileSync(join(config,'language.json'),'utf8'),'{"language":"fr"}')
run(engine,['--json','uninstall'])
assert.deepEqual(readFileSync(document),originalDoc)
assert.equal(readFileSync(join(config,'language.json'),'utf8'),'{"language":"fr"}')
console.log('Real setup, SHA-256 rejection, 100/102, update, 103, rollback, Electron relaunch/confirmation and data preservation passed: '+root)

'use strict'
const path = require('node:path')
const { spawn } = require('node:child_process')
const { managedInstallation } = require('./installation.cjs')
const RELEASES_URL = 'https://github.com/MrMybal/CyMD/releases/latest'

// Only the engine owns release selection, trust, downloads and replacement.
function installedEngine(options) { return managedInstallation(options) }

function runEngine(file, args, { spawnProcess = spawn, timeout = 60000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawnProcess(file, args, { cwd: path.dirname(file), shell: false, windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = '', stderr = '', failure
    const timer = setTimeout(() => { failure = new Error('CyInstaller timed out'); child.kill() }, timeout)
    const collect = (target, chunk) => {
      if (target === 'out') stdout += chunk
      else stderr += chunk
      if (stdout.length + stderr.length > 1024 * 1024) {
        failure = new Error('CyInstaller output limit exceeded'); child.kill()
      }
    }
    child.stdout.setEncoding('utf8'); child.stderr.setEncoding('utf8')
    child.stdout.on('data', chunk => collect('out', chunk))
    child.stderr.on('data', chunk => collect('err', chunk))
    child.once('error', error => { clearTimeout(timer); reject(error) })
    child.once('close', code => {
      clearTimeout(timer)
      if (failure) return reject(failure)
      let result
      for (const line of stdout.split(/\r?\n/)) {
        try { const event = JSON.parse(line); if (event.type === 'result') result = event } catch { /* diagnostic */ }
      }
      if (!result || result.v !== 1 || result.code !== code)
        return reject(new Error('CyInstaller: invalid result (exit ' + code + '). ' + stderr.trim().slice(-2000)))
      resolve({ code, result, stderr })
    })
  })
}

function launchWindow(file, args, onClose, spawnProcess = spawn) {
  return new Promise((resolve, reject) => {
    const child = spawnProcess(file, args, { cwd: path.dirname(file), shell: false,
      detached: true, windowsHide: false, stdio: 'ignore' })
    child.once('error', error => { onClose(); reject(error) })
    child.once('close', onClose)
    child.once('spawn', () => { child.unref(); resolve() })
  })
}

function updateLaunchArguments(argv) {
  const files = [], flag = '--cy-updated-from'
  let updatedFrom = null
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === flag) { updatedFrom = argv[++i] || null; continue }
    if (argv[i].startsWith(flag + '=')) { updatedFrom = argv[i].slice(flag.length + 1); continue }
    files.push(argv[i])
  }
  if (updatedFrom && !/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.+-]+)?$/.test(updatedFrom)) updatedFrom = null
  return { files, updatedFrom }
}

function createUpdates({ app, showDialog, openExternal, getLanguage = () => 'en',
  tr = (text, ...values) => text.replace(/\{(\d+)\}/g, (_, i) => String(values[i])),
  engine = installedEngine({ packaged: app.isPackaged }), run = runEngine, launch = launchWindow,
  pid = process.pid, log = console.warn }) {
  let busy = false, windowOpen = false, timer = null, started = false, confirmed = false
  const args = (...command) => ['--json', '--lang', getLanguage(), ...command]
  const errorDetail = ({ code, result, stderr }) => new Error(
    'CyInstaller (' + code + '): ' + (result.error || result.status || '') + ' ' + (result.message || stderr || ''))
  async function report(error, visible = true) {
    log('CyMD updater:', error.message)
    if (visible) await showDialog({ type: 'warning', message: tr('La mise à jour n’a pas pu aboutir.'),
      detail: tr('CyInstaller a signalé une erreur. Réessayez ou réparez l’installation avec le setup officiel.') + '\n\n' + error.message })
  }
  async function showWindow(startup = false) {
    if (windowOpen) return
    windowOpen = true
    try {
      await launch(engine.ui, ['--lang', getLanguage(), ...(startup ? ['startup'] : ['update', 'ui']),
        '--wait-pid', String(pid), '--relaunch'], () => { windowOpen = false })
    } catch (error) { windowOpen = false; throw error }
  }
  async function check(manual = true) {
    if (busy || windowOpen) return
    busy = true
    try {
      if (!engine) {
        if (manual) {
          const { response } = await showDialog({ type: 'info', message: tr('Mises à jour de CyMD'),
            detail: tr('Cette copie n’est pas gérée par CyInstaller. Sur Windows, installez le setup officiel dans un dossier vide distinct. Sur macOS ou Linux, téléchargez le nouveau paquet. Vos documents et réglages sont conservés.'),
            buttons: [tr('Ouvrir les releases'), tr('Fermer')], cancelId: 1 })
          if (response === 0) await openExternal(RELEASES_URL)
        }
        return
      }
      const response = await run(engine.cli, args('check', ...(manual ? [] : ['--auto'])))
      if (![0, 100, 102].includes(response.code)) throw errorDetail(response)
      if (response.code === 100 || response.code === 102) await showWindow()
      else if (manual) await showDialog({ type: 'info', message: tr('CyMD {0} est à jour.', app.getVersion()),
        detail: response.result.offline ? tr('Résultat hors ligne : dernière vérification disponible en cache.') : '' })
    } catch (error) { await report(error, manual) }
    finally { busy = false }
  }
  return {
    check,
    async startup() {
      if (!engine) return true
      busy = true
      try {
        const response = await run(engine.cli, args('startup'))
        if (response.code === 103) { await showWindow(true); return false }
        if (response.code !== 0) throw errorDetail(response)
        started = true
      } catch (error) { await report(error) }
      finally { busy = false }
      return true
    },
    async confirm() {
      if (!engine || !started || confirmed || busy || windowOpen) return
      busy = true
      try {
        const response = await run(engine.cli, args('confirm'))
        if (response.code !== 0) throw errorDetail(response)
        confirmed = true
      } catch (error) { await report(error) }
      finally { busy = false }
    },
    start() {
      if (!engine || timer) return
      timer = setTimeout(() => { timer = null; void check(false) }, 15000)
      timer.unref?.()
    },
    stop() { clearTimeout(timer); timer = null },
  }
}
module.exports = { createUpdates, installedEngine, runEngine, updateLaunchArguments, launchWindow }

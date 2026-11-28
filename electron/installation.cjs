'use strict'
const fs = require('node:fs')
const path = require('node:path')
const APP_ID = 'fr.cyberalien.cymd'

function inside(root, candidate) {
  const relative = path.relative(root, candidate)
  return relative === '' || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative))
}

// Resolve existing ancestors too: a portable directory must never escape via a link.
function localPath(root, relative) {
  if (typeof relative !== 'string' || !relative || /[\\:\u0000]/.test(relative) || path.isAbsolute(relative)) throw new Error('Invalid portable path')
  const absolute = path.resolve(root, relative)
  if (absolute === root || !inside(root, absolute)) throw new Error('Portable path escapes application')
  let existing = absolute
  while (!fs.existsSync(existing)) existing = path.dirname(existing)
  if (!inside(root, fs.realpathSync(existing))) throw new Error('Portable path escapes through a link')
  return absolute
}

function managedInstallation({root = path.dirname(process.execPath), platform = process.platform, packaged = false} = {}) {
  if (!packaged || !['win32','linux'].includes(platform)) return null
  try {
    root = fs.realpathSync(root)
    const directory = path.join(root, '_cyinstall'), suffix = platform === 'win32' ? '.exe' : ''
    const cli = path.join(directory, 'cyinstall' + suffix), ui = path.join(directory, 'cyinstall-ui' + suffix)
    for (const file of [directory, cli, ui, path.join(directory,'app-install.json')]) {
      if (!inside(root, fs.realpathSync(file))) return null
    }
    if (!fs.statSync(cli).isFile() || !fs.statSync(ui).isFile()) return null
    const receipt = JSON.parse(fs.readFileSync(path.join(directory,'app-install.json'),'utf8'))
    if (receipt.app_id !== APP_ID) return null
    if (receipt.portable === true) {
      const markerFile = path.join(directory,'portable.json')
      if (!inside(root, fs.realpathSync(markerFile))) return null
      const marker = JSON.parse(fs.readFileSync(markerFile,'utf8'))
      if (marker.portable_format !== 1 || marker.app_id !== APP_ID || receipt.install_dir !== '.') return null
      const paths = Object.fromEntries(['config','data','cache','logs'].map(key => [key,localPath(root,receipt.paths?.[key])]))
      if (Object.values(paths).some(value => inside(directory,value) || inside(value,directory))) return null
      return {root,directory,cli,ui,portable:true,paths}
    }
    if (fs.existsSync(path.join(directory,'portable.json')) || typeof receipt.install_dir !== 'string' || !path.isAbsolute(receipt.install_dir)) return null
    const normalize = value => platform === 'win32' ? fs.realpathSync(value).toLowerCase() : fs.realpathSync(value)
    if (normalize(receipt.install_dir) !== normalize(root)) return null
    return {root,directory,cli,ui,portable:false}
  } catch { return null }
}

function configureStorage(app) {
  const installation = managedInstallation({packaged:app.isPackaged})
  if (app.isPackaged && fs.existsSync(path.join(path.dirname(process.execPath),'_cyinstall/portable.json')) && !installation?.portable) {
    throw new Error('Invalid CyMD portable layout. Restore the complete portable archive while preserving UserData.')
  }
  if (installation?.portable) {
    for (const directory of Object.values(installation.paths)) fs.mkdirSync(directory,{recursive:true})
    app.setPath('userData',installation.paths.config)
    app.setPath('sessionData',installation.paths.cache)
    app.setAppLogsPath(installation.paths.logs)
    const crashes = path.join(installation.paths.logs,'Crashpad')
    fs.mkdirSync(crashes,{recursive:true})
    app.setPath('crashDumps',crashes)
  }
  return installation
}
module.exports = {managedInstallation,configureStorage}

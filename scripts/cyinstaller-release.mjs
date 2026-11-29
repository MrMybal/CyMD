import {readFileSync,existsSync,readdirSync,mkdirSync} from 'node:fs'
import {resolve,dirname,join} from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const pkg=JSON.parse(readFileSync('package.json','utf8'))
const manifest=JSON.parse(readFileSync('.cyinstaller/cyinstaller.json','utf8'))
const platform=process.platform==='win32'?'win-x64':process.platform==='linux'?'linux-x64':null
assert.ok(platform,'CyInstaller packaging requires Windows or Linux x64')
assert.equal(process.arch,'x64')
assert.deepEqual(manifest.signing,{mode:'github'},'This release uses GitHub HTTPS/SHA-256 without signing keys')
assert.equal(manifest.app.name,pkg.productName,'Keep the real application display name')
assert.equal(manifest.install.allow_custom_dir,true,'Keep the installation directory selectable')
assert.deepEqual(manifest.install.default_dir,{user:'{programs}/{app.name}',machine:'{programfiles}/{app.name}'},'Keep the normal parents and the application name as the final folder')
const cli=resolve(process.env.CYINSTALLER_CLI || '')
const suffix=process.platform==='win32'?'.exe':''
assert.ok(process.env.CYINSTALLER_CLI && existsSync(cli),'Set CYINSTALLER_CLI to the engine extracted from the verified archive in .cyinstaller/engine.json')
assert.ok(existsSync(join(dirname(cli),'cyinstall-ui'+suffix)),'Missing matching engine UI')
const appDir=resolve(process.env.CYINSTALLER_APP_DIR || (process.platform==='win32'?'release/win-unpacked':'release/linux-unpacked'))
const out=resolve(process.env.CYINSTALLER_OUT || `release/${pkg.version}/${platform}`)
assert.ok(existsSync(join(appDir,manifest.platforms[process.platform==='win32'?'windows':'linux'].main_executable)),'Build the native application first')
assert.ok(!existsSync(join(appDir,'_cyinstall')),'Input payload must not contain manufactured engine state')
assert.ok(!existsSync(out)||readdirSync(out).length===0,'Use an empty release output')
mkdirSync(out,{recursive:true})
const args=['release','--manifest','.cyinstaller/cyinstaller.json','--changelog','CHANGELOG.md','--app-dir',appDir,
  '--version',pkg.version,'--platform',platform,'--out',out,'--no-websetup']
if(process.env.CYINSTALLER_PREVIOUS)args.push('--previous',resolve(process.env.CYINSTALLER_PREVIOUS))
const env={...process.env}
for(const name of ['CYINSTALLER_SIGNING_KEY','CYINSTALLER_KEY_FILE','CYINSTALLER_ROTATE_FROM_KEY'])delete env[name]
const result=spawnSync(cli,args,{env,stdio:'inherit',shell:false,windowsHide:true})
if(result.error)throw result.error
assert.equal(result.status,0,'CyInstaller release failed')
for(const file of ['update.json','cyinstaller.json',`cyinstall-${platform}.zip`,'SHA256SUMS.txt',
  `CyMD-${pkg.version}-${platform}-portable.zip`,`CyMD-${pkg.version}-${platform}-portable-payload.zip`])assert.ok(existsSync(join(out,file)),`Missing ${file}`)
assert.ok(!existsSync(join(out,'update.json.sig')),'GitHub-only mode must not claim an Ed25519 signature')
const update=JSON.parse(readFileSync(join(out,'update.json'),'utf8'))
assert.equal(update.app_id,pkg.build.appId)
assert.equal(update.version,pkg.version)
assert.ok(update.assets[platform].setup&&update.assets[platform].payload&&update.assets[platform].portable_payload)
console.log(`Complete GitHub-only CyInstaller ${platform} release: ${out}`)

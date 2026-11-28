const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { tmpdir } = require('node:os')
const { managedInstallation } = require('../electron/installation.cjs')
const id = 'fr.cyberalien.cymd'
function fixture(t) {
  const base = fs.mkdtempSync(path.join(tmpdir(),'cymd-portable-'))
  t.after(()=>fs.rmSync(base,{recursive:true,force:true}))
  function create(name) {
    const root=path.join(base,name), engine=path.join(root,'_cyinstall')
    fs.mkdirSync(engine,{recursive:true})
    for (const name of ['cyinstall','cyinstall-ui']) fs.writeFileSync(path.join(engine,name),'')
    const receipt={app_id:id,portable:true,install_dir:'.',paths:{config:'UserData/config',data:'UserData/data',cache:'UserData/cache',logs:'UserData/logs'}}
    fs.writeFileSync(path.join(engine,'portable.json'),JSON.stringify({app_id:id,portable_format:1}))
    const save=()=>fs.writeFileSync(path.join(engine,'app-install.json'),JSON.stringify(receipt))
    save()
    return {root,engine,receipt,save,read:()=>managedInstallation({root,platform:'linux',packaged:true})}
  }
  return {base,create}
}
test('portable receipt follows its own relocated copy and keeps profiles isolated', t=>{
  const {base,create}=fixture(t), first=create('first'), second=create('second')
  const original=first.read()
  assert.equal(original.paths.config,path.join(first.root,'UserData/config'))
  assert.notEqual(original.paths.config,second.read().paths.config)
  const moved=path.join(base,'moved épreuve #1');fs.renameSync(first.root,moved)
  const found=managedInstallation({root:moved,platform:'linux',packaged:true})
  assert.equal(found.cli,path.join(moved,'_cyinstall/cyinstall'))
  assert.equal(found.paths.config,path.join(moved,'UserData/config'))
  assert.equal(second.read().root,second.root)
})
test('invalid identity, receipt and paths never redirect a portable profile',t=>{
  const {create}=fixture(t), f=create('copy')
  for (const bad of ['../outside','/tmp/outside','C:/outside','_cyinstall/profile','.']) {
    f.receipt.paths.config=bad;f.save();assert.equal(f.read(),null,bad)
  }
  f.receipt.paths.config='UserData/config';f.receipt.install_dir=f.root;f.save();assert.equal(f.read(),null)
  f.receipt.install_dir='.';f.receipt.app_id='other';f.save();assert.equal(f.read(),null)
  f.receipt.app_id=id;f.save();fs.writeFileSync(path.join(f.engine,'portable.json'),JSON.stringify({app_id:'other',portable_format:1}))
  assert.equal(f.read(),null)
})
test('portable paths cannot traverse a directory link to another copy',t=>{
  const {base,create}=fixture(t), f=create('copy'), outside=path.join(base,'other-data')
  fs.mkdirSync(outside)
  fs.symlinkSync(outside,path.join(f.root,'UserData'),process.platform==='win32'?'junction':'dir')
  assert.equal(f.read(),null)
  assert.ok(fs.existsSync(outside))
})

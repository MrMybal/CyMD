const { test } = require('node:test')
const assert = require('node:assert/strict')
const { EventEmitter } = require('node:events')
const { PassThrough } = require('node:stream')
const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = require('node:fs')
const { join } = require('node:path')
const { tmpdir } = require('node:os')
const { createUpdates, runEngine, installedEngine, updateLaunchArguments, launchWindow } = require('../electron/updates.cjs')
const { createTranslator } = require('../electron/i18n.cjs')
function setup({ engine = { cli: '/app/_cyinstall/cyinstall', ui: '/app/_cyinstall/cyinstall-ui' }, code = 0, language = 'fr' } = {}) {
  const calls = { commands: [], windows: [], dialogs: [], links: [], logs: [] }
  let closeWindow
  const deps = { app: { isPackaged: true, getVersion: () => '0.1.7' }, engine, pid: 123,
    getLanguage: () => language, tr: createTranslator(language).tr,
    run: async (file, args) => { calls.commands.push({ file, args }); return { code, result: { code, status: 'test', message: 'signature invalid' } } },
    launch: async (file, args, close) => { calls.windows.push({ file, args }); closeWindow = close },
    log: (...args) => calls.logs.push(args),
    showDialog: async options => { calls.dialogs.push(options); return { response: 0 } },
    openExternal: async url => calls.links.push(url) }
  return { calls, deps, create: () => createUpdates(deps), close: () => closeWindow() }
}
test('manual check bypasses interval; automatic check delegates --auto; no local release logic', async () => {
  const s = setup(), u = s.create()
  await u.check(false); await u.check()
  assert.deepEqual(s.calls.commands.map(c => c.args), [
    ['--json','--lang','fr','check','--auto'], ['--json','--lang','fr','check']])
  assert.equal(s.calls.dialogs.length, 1)
})
test('available and cached-ready open one matching UI, keep app running and allow Later/retry', async () => {
  for (const code of [100,102]) {
    const s = setup({code}), u = s.create()
    await u.check(); await u.check()
    assert.equal(s.calls.commands.length, 1); assert.equal(s.calls.windows.length, 1)
    assert.deepEqual(s.calls.windows[0].args, ['--lang','fr','update','ui','--wait-pid','123','--relaunch'])
    s.close(); await u.check(); assert.equal(s.calls.commands.length, 2)
  }
})
test('unmanaged copies do not use an old updater or run a downloaded setup', async () => {
  const s = setup({engine:null}), u = s.create()
  assert.equal(await u.startup(), true)
  await u.confirm(); await u.check(false); assert.equal(s.calls.dialogs.length, 0)
  await u.check(); assert.equal(s.calls.commands.length, 0)
  assert.deepEqual(s.calls.links, ['https://github.com/MrMybal/CyMD/releases/latest'])
})
test('network/integrity/missing-registration errors are never shown as up to date and retain details', async () => {
  for (const code of [1,4,5,7,9,11]) {
    const s = setup({code}), u=s.create()
    await u.check(false); assert.equal(s.calls.dialogs.length,0)
    await u.check(); assert.match(s.calls.dialogs[0].detail,/signature invalid/)
    assert.equal(s.calls.windows.length,0)
  }
})
test('concurrent check is serialized', async () => {
  const s=setup(); let finish
  s.deps.run=()=>new Promise(resolve=>{finish=resolve})
  const u=s.create(), pending=u.check(false)
  await u.check(); finish({code:0,result:{}}); await pending
  assert.equal(s.calls.dialogs.length,0)
})
test('startup precedes confirmation; confirmation is once only', async () => {
  const s=setup(),u=s.create()
  await u.confirm(); assert.equal(s.calls.commands.length,0)
  await u.startup(); await u.confirm(); await u.confirm()
  assert.deepEqual(s.calls.commands.map(c=>c.args[3]),['startup','confirm'])
})
test('103 launches recovery before editor creation; failed relay is recoverable and not confirmed', async () => {
  const s=setup({code:103}),u=s.create()
  assert.equal(await u.startup(),false); await u.confirm()
  assert.equal(s.calls.commands.length,1); assert.equal(s.calls.windows[0].args[2],'startup')
  const f=setup({code:103}); f.deps.launch=async()=>{throw new Error('ENOENT')}
  const failed=f.create(); assert.equal(await failed.startup(),true); await failed.confirm()
  assert.match(f.calls.dialogs[0].detail,/ENOENT/); assert.equal(f.calls.commands.length,1)
})
test('English prompts and offline cache notice are translated', async () => {
  const s=setup({language:'en'});s.deps.run=async()=>({code:0,result:{offline:true}})
  await s.create().check()
  assert.equal(s.calls.dialogs[0].message,'CyMD 0.1.7 is up to date.')
  assert.match(s.calls.dialogs[0].detail,/Offline/)
})
test('UI launch failure permits retry',async()=>{
  const s=setup({code:100});let attempts=0
  s.deps.launch=async()=>{attempts++;throw new Error('cannot launch')}
  const u=s.create();await u.check();await u.check();assert.equal(attempts,2)
})
test('installed engine requires own registration, both executables and supported packaged app',t=>{
  const root=mkdtempSync(join(tmpdir(),'cymd-engine-'));t.after(()=>rmSync(root,{recursive:true,force:true}))
  const dir=join(root,'_cyinstall');mkdirSync(dir)
  const options={root,platform:'win32',packaged:true,portable:false}
  assert.equal(installedEngine(options),null)
  writeFileSync(join(dir,'cyinstall.exe'),'');writeFileSync(join(dir,'cyinstall-ui.exe'),'')
  writeFileSync(join(dir,'app-install.json'),JSON.stringify({app_id:'other.app'}))
  assert.equal(installedEngine(options),null)
  writeFileSync(join(dir,'app-install.json'),JSON.stringify({app_id:'fr.cyberalien.cymd',install_dir:root}))
  assert.ok(installedEngine(options))
  writeFileSync(join(dir,'app-install.json'),JSON.stringify({app_id:'fr.cyberalien.cymd',install_dir:join(root,'other')}))
  assert.equal(installedEngine(options),null)
  writeFileSync(join(dir,'app-install.json'),JSON.stringify({app_id:'fr.cyberalien.cymd',install_dir:root}))
  assert.ok(installedEngine({...options,portable:true}), 'framework portability does not override a valid local receipt')
  for(const extra of [{packaged:false},{platform:'darwin'}])assert.equal(installedEngine({...options,...extra}),null)
})
function fakeProcess(output,code,stderr='') {
  return ()=>{const child=new EventEmitter();child.stdout=new PassThrough();child.stderr=new PassThrough()
    child.kill=()=>child.emit('close',null)
    process.nextTick(()=>{child.stdout.end(output);child.stderr.end(stderr);child.emit('close',code)})
    return child}
}
test('JSON protocol selects last result, preserves failures, rejects missing/mismatched results',async()=>{
  const out='diagnostic\n{"v":1,"type":"result","code":0}\n{"v":1,"type":"result","code":100}\n'
  assert.equal((await runEngine('/app/cli',[],{spawnProcess:fakeProcess(out,100)})).code,100)
  for(const [text,code] of [['',0],['{"v":1,"type":"result","code":0}',5],['{"type":"result","code":0}',0]])
    await assert.rejects(runEngine('/app/cli',[],{spawnProcess:fakeProcess(text,code,'diagnostic')}),/invalid result/)
})
test('spawned UI uses explicit argument arrays, actual PID and no shell',async()=>{
  let options,args
  const spawn=(file,a,o)=>{args=a;options=o;const c=new EventEmitter();c.unref=()=>{};process.nextTick(()=>c.emit('spawn'));return c}
  await launchWindow('/app with spaces/_cyinstall/ui',['update','ui','--wait-pid','123'],()=>{},spawn)
  assert.equal(options.shell,false);assert.equal(options.detached,true);assert.equal(args[3],'123')
})
test('relaunch metadata is not treated as a document path',()=>{
  assert.deepEqual(updateLaunchArguments(['a.md','--cy-updated-from','0.1.6','b.cymd']),{files:['a.md','b.cymd'],updatedFrom:'0.1.6'})
  assert.equal(updateLaunchArguments(['--cy-updated-from=bad.md']).updatedFrom,null)
})

test('hung engine times out without freezing the caller',async()=>{
  const spawn=()=>{const c=new EventEmitter();c.stdout=new PassThrough();c.stderr=new PassThrough();c.kill=()=>c.emit('close',null);return c}
  await assert.rejects(runEngine('/app/cli',[],{spawnProcess:spawn,timeout:5}),/timed out/)
})

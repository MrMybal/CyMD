import {readFileSync,writeFileSync,readdirSync,mkdirSync,copyFileSync,existsSync} from 'node:fs'
import {resolve,join,basename} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const pkg=JSON.parse(readFileSync('package.json','utf8'))
const base=resolve(process.argv[2] || `release/${pkg.version}`)
const output=resolve(process.argv[3] || join(base,'publish'))
assert.ok(!existsSync(output)||readdirSync(output).length===0,'Use an empty publication directory')
mkdirSync(output,{recursive:true})
let combined
for(const platform of ['win-x64','linux-x64']) {
  const folder=join(base,platform),update=JSON.parse(readFileSync(join(folder,'update.json'),'utf8'))
  assert.equal(update.version,pkg.version)
  assert.equal(update.app_id,pkg.build.appId)
  assert.ok(update.assets[platform])
  if(!combined)combined={...update,assets:{}}
  assert.deepEqual(update.signing,combined.signing,'Platform verification policies differ')
  assert.equal(update.manifest.sha256,combined.manifest.sha256,'Platform manifests differ')
  combined.assets[platform]=update.assets[platform]
  for(const name of readdirSync(folder).filter(name=>!['update.json','SHA256SUMS.txt'].includes(name))) {
    assert.ok(!name.endsWith('.sig'),'GitHub mode has no signature assets')
    const src=join(folder,name),dest=join(output,basename(name))
    if(existsSync(dest))assert.deepEqual(readFileSync(dest),readFileSync(src),'Shared asset differs: '+name)
    else copyFileSync(src,dest)
  }
}
writeFileSync(join(output,'update.json'),JSON.stringify(combined,null,2)+'\n')
function checksums() {
  const entries=readdirSync(output).filter(name=>name!=='SHA256SUMS.txt').sort()
  writeFileSync(join(output,'SHA256SUMS.txt'),entries.map(name=>createHash('sha256').update(readFileSync(join(output,name))).digest('hex')+'  '+name).join('\n')+'\n')
}
checksums()
console.log(`Merged ${pkg.version} Windows/Linux publication assets in ${output}`)

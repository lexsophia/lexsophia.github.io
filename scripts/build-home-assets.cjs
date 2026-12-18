// Run with Node after editing assets/lexsophia-home.js or .css.
// --check only needs Node. Build via esbuild 0.25.12 on PATH or npm exec.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..');
const hash = data => createHash('sha256').update(data).digest('hex').slice(0,12);
const check = process.argv.includes('--check');
const esbuild = process.env.ESBUILD_BINARY_PATH;
const version = '0.25.12';
const run = (args,opts) => esbuild ? execFileSync(esbuild,args,opts) :
  execFileSync('npm',['exec','--yes','--package=esbuild@'+version,'--','esbuild',...args],opts);
if (!check) assert.equal(run(['--version']).toString().trim(),version);
for (const ext of ['js','css']) {
  const name = 'lexsophia-home.'+ext;
  const input = fs.readFileSync(path.join(root,'assets',name));
  const out = path.join(root,'assets/min',name);
  const header = '/* Generated from '+name+' '+hash(input)+' via esbuild '+version+' */\n';
  if (!check) {
    const result = run(['--loader='+ext,'--target=es2020','--charset=utf8','--minify','--legal-comments=inline'],{input,encoding:'utf8'});
    fs.mkdirSync(path.dirname(out),{recursive:true});
    fs.writeFileSync(out,header+result);
  }
  const body = fs.readFileSync(out,'utf8');
  assert.ok(body.startsWith(header),'Rebuild '+name);
  const url = '/assets/min/'+name+'?v='+hash(body);
  for (const rel of ['index.html','sw.js']) {
    const file = path.join(root,rel);
    const old = fs.readFileSync(file,'utf8');
    const updated = old.replace(new RegExp('/assets/(?:min/)?lexsophia-home[.]'+ext+'[?]v=[a-f0-9]+','g'),url);
    assert.ok(updated.includes(url),'Missing '+url);
    if (check) assert.equal(updated===old,true,'Stale '+rel);
    else if (updated!==old) fs.writeFileSync(file,updated);
  }
}

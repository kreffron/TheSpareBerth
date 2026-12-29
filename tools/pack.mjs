// Makes the copy of the game that’s played from a link: the same code in one file instead of a hundred and fifty, so that a phone isn’t asking for them one at a time.
//   npm i esbuild (anywhere), then: ESBUILD=/that/folder/node_modules/esbuild/lib/main.js node tools/pack.mjs out/
import fs from 'node:fs';import path from 'node:path';
const {build}=(await import(process.env.ESBUILD||'esbuild')).default,out=process.argv[2]||'out/';fs.rmSync(path.join(out,'code'),{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
await build({entryPoints:['game/main.js'],bundle:true,format:'esm',outdir:path.join(out,'code'),external:['three','three/addons/*'],minifyWhitespace:true,minifySyntax:true,charset:'utf8',target:['es2022','safari16'],legalComments:'none',logLevel:'warning'});
fs.writeFileSync(path.join(out,'index.html'),fs.readFileSync('index.html','utf8').replace('src="game/main.js"','src="code/main.js"'));
// Only what the game asks for: single sounds are already inside the two packs
const pack=f=>{const b=fs.readFileSync(f);return JSON.parse(b.subarray(4,4+b.readUInt32LE(0))).map(l=>l[0])},inside=new Set([...pack('assets/audio/sfx.bin'),...pack('assets/audio/more.bin')]);
const code=['game','rules'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync(d+'/'+f,'utf8'))).join('\n');
// Kept in the repository, because other things were made out of them, but never loaded
const spare=/\/(troop-dropship|battle-cruiser|shock-trooper|construction-worker|sci-fi-trooper|sci-fi-heavy-trooper|desert-legionnaire|runner-woman|business-woman|business-man|casual-man|casual-woman)\.glb$|light\/(gray|fine|sky-dawn|f-dirt-[cnr])\.webp$/;
const skip=/moves\.json$/;const want=[];const walk=d=>{for(const f of fs.readdirSync(d)){const p=d+'/'+f;if(fs.statSync(p).isDirectory())walk(p);else if(!spare.test(p)&&!skip.test(p)&&!(d==='assets/audio'&&inside.has(f.replace('.mp3',''))))want.push(p)}};walk('assets');
const list=[['index.html',path.join(out,'index.html')],['CREDITS.md','CREDITS.md'],['game/style.css','game/style.css'],['game/skin.css','game/skin.css'],...fs.readdirSync(path.join(out,'code')).map(f=>['code/'+f,path.join(out,'code',f)]),...want.map(p=>[p,p])].map(([as,p])=>({as,path:path.resolve(p),size:fs.statSync(p).size}));
fs.writeFileSync(path.join(out,'files.json'),JSON.stringify(list));console.log(list.length,'files',(list.reduce((n,f)=>n+f.size,0)/2**20).toFixed(1),'MiB, code in',fs.readdirSync(path.join(out,'code')).length)

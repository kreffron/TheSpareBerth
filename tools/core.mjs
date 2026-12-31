// Bundles the story and rules into one plain script that any JavaScript engine can run: unreal/SpareBerth/Content/Core/spareberth.js, global "SpareBerth"
import fs from 'fs';const{default:es}=await import(process.env.ESBUILD||'esbuild');const root=new URL('../',import.meta.url).pathname;fs.mkdirSync(root+'unreal/SpareBerth/Content/Core',{recursive:true});
const r=await es.build({entryPoints:[root+'core/host.js'],bundle:true,format:'iife',globalName:'SpareBerth',target:'es2022',platform:'neutral',outfile:root+'unreal/SpareBerth/Content/Core/spareberth.js',charset:'utf8',legalComments:'none',logLevel:'warning'});
console.log((fs.statSync(root+'unreal/SpareBerth/Content/Core/spareberth.js').size/1e6).toFixed(2)+' MB',r.warnings.length+' warnings');

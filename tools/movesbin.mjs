// assets/moves.json is where movements are kept and changed. The game reads assets/moves.bin, which is a quarter smaller. Run this after any change: node tools/movesbin.mjs
import fs from 'node:fs';const d=JSON.parse(fs.readFileSync('assets/moves.json')),B=[];let at=0;
for(const r of Object.values(d.rigs))for(const c of Object.values(r.clips))for(const k in c)if(typeof c[k]==='string'){const b=Buffer.from(c[k],'base64');c[k]=[at,b.length/2];B.push(b);at+=b.length}
let j=Buffer.from(JSON.stringify(d));j=Buffer.concat([j,Buffer.alloc(-(j.length+4)&3,32)]);const n=Buffer.alloc(4);n.writeUInt32LE(j.length);fs.writeFileSync('assets/moves.bin',Buffer.concat([n,j,...B]));console.log((4+j.length+at)/1024|0,'KB');

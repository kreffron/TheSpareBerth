// Lines that only make sense if somebody who might have stayed aboard has just asked something.   node tools/orphans.mjs
import fs from 'fs';const B=/^(juno|tomas|neve|caldis|ledger|cass|moru)$/,out=[];
for(const f of fs.readdirSync('rules').filter(f=>f.endsWith('.js'))){const T=fs.readFileSync('rules/'+f,'utf8');
  for(const m of T.matchAll(/`([^`]*)`/g)){const at=T.slice(0,m.index).split('\n').length,L=m[1].split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const q=l.match(/^([a-z][a-z0-9]*|@)([!?]?): (.*)$/);return q?{w:q[1],b:q[2],t:q[3]}:{w:'',t:l}});
    L.forEach((l,i)=>{if(!B.test(l.w)||l.b)return;const n=L[i+1];if(!n||!n.w||n.w===l.w)return;if(/\?["*…]*$/.test(l.t))out.push([f+':'+at,l.w+': '+l.t,(n.b?'!':'')+n.w+': '+n.t])})}}
console.log(out.length);for(const o of out)console.log(o[0].padEnd(16),'|',o[1].slice(-110),'\n                 >',o[2].slice(0,120));
// …and stage directions about “he” or “she” that lean on a line which may not have been said
const P=[];for(const f of fs.readdirSync('rules').filter(f=>f.endsWith('.js'))){const T=fs.readFileSync('rules/'+f,'utf8');for(const m of T.matchAll(/`([^`]*)`/g)){const at=T.slice(0,m.index).split('\n').length,L=m[1].split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const q=l.match(/^([a-z][a-z0-9]*|@)([!?]?): (.*)$/);return q?{w:q[1],b:q[2],t:q[3]}:{w:'',t:l}});
  L.forEach((l,i)=>{if(l.w)return;if(!/^(He|She|His|Her|He’s|She’s|He's|She's)\b/.test(l.t))return;const p=L[i-1],who=/^(He|His)/.test(l.t)?/^(tomas|caldis|cass)$/:/^(juno|neve|moru)$/;let j=i-1;while(j>=0&&!L[j].w)j--;const q=L[j],n=L[i+1];if(q&&q.b||!(q&&who.test(q.w)||(!q||!p)&&n&&who.test(n.w)&&!n.b))return;P.push([f+':'+at,(q?q.w+': '+q.t:'(start)').slice(-90),l.t.slice(0,130)])})}}
console.log('\nPRONOUNS',P.length);for(const o of P)console.log(o[0].padEnd(15),'|',o[1],'\n                >',o[2]);

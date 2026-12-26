// node tools/credits.mjs   writes CREDITS.md out of the list in game/credits.js, so the game and the page always say the same
import fs from 'fs';const src=fs.readFileSync(new URL('../game/credits.js',import.meta.url),'utf8').replace(/^import .*$/gm,''),{PARTS,TUNES}=await import('data:text/javascript,'+encodeURIComponent(src));
const SB='https://www.scottbuckley.com.au/library/',a=(t,u)=>u?`[${t}](${u})`:t,out=['# Credits','','Everybody whose work is in *The Spare Berth*. The game shows this same list from its main menu and at the end of the story.',''];
for(const[h,lines,tunes]of PARTS){out.push('## '+h,'');for(const[t,s,u]of lines)out.push(`- **${a(t,u)}**${s?`: ${s}`:''}`);if(tunes)for(const[t,w,u]of tunes)out.push(`  - [${t}](${SB+u}/) by Scott Buckley. ${w}. CC BY 4.0.`);out.push('')}
out.push('The README says which file each piece ended up in.','');fs.writeFileSync(new URL('../CREDITS.md',import.meta.url),out.join('\n'));console.log(PARTS.length,'parts',TUNES.length,'tunes')

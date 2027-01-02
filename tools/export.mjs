// Everything that isn't story, as plain tables another engine can read: unreal/SpareBerth/Content/Data/*.json. The story and the rules themselves stay in core/.
import fs from 'fs';const R=new URL('../rules/',import.meta.url).href,I=f=>import(R+f+'.js'),out=new URL('../unreal/SpareBerth/Content/Data/',import.meta.url).pathname;fs.mkdirSync(out,{recursive:true});
const D=await I('data'),H=await I('hero'),A=await I('arts'),M=await I('moves'),S=await I('stims'),T=await I('tricks'),P=await I('places'),IT=await I('items'),MO=await I('mods'),B=await I('bonds'),ST=await I('story'),X=await I('xp'),E=await I('engine'),{ROLE}=await I('roles'),{PEOPLE}=await I('act1'),{STAGE}=await I('stage');
const tidy=v=>v instanceof Set?[...v]:v instanceof RegExp?String(v):typeof v==='function'?undefined:v&&typeof v==='object'?Array.isArray(v)?v.map(tidy):Object.fromEntries(Object.entries(v).map(([k,w])=>[k,tidy(w)]).filter(e=>e[1]!==undefined)):v;
// Unreal's data tables want a list of rows, each with a Name
const rows=(o,f=v=>v)=>Object.entries(o).map(([k,v])=>({Name:k,...tidy(f(v,k))})),L={};
const put=(n,d)=>{L[n]=Array.isArray(d)?d.length:Object.keys(d).length;fs.writeFileSync(out+n+'.json',JSON.stringify(d,null,1))};
put('weapons',rows(D.WEAPONS,v=>({title:v.name,...v})));put('armor',rows(D.ARMOR));put('shields',rows(D.SHIELDS,v=>typeof v==='object'&&!Array.isArray(v)?v:{value:v}));put('grenades',rows(D.GRENADES));put('powers',rows(D.POWERS));put('enemies',rows(D.ENEMIES));put('newer_enemies',rows(D.NEWER));
put('supplies',rows(S.STIM,v=>({title:v[0],tell:v[1],price:v[2],use:v[3]})));put('techniques',rows(A.STUNT,v=>({title:v[0],tell:v[1],cost:v[2],aim:v[3]})));put('moves',rows(M.MOVE,v=>Array.isArray(v)?{title:v[0],tell:v[1]}:v));put('knacks',rows(M.KNACK,v=>Array.isArray(v)?{title:v[0],tell:v[1]}:v));put('talents',rows(H.TALENT,v=>({title:v[0],tell:v[1]})));
put('classes',rows(H.CLASS));put('origins',rows(H.ORIGINS));put('backgrounds',rows(H.BACKGROUNDS));put('companions',rows(H.CREW));put('tricks',rows(T.TRICK,v=>Array.isArray(v)?{title:v[0],tell:v[1]}:v));put('bosses',rows(T.BOSS));put('traits',rows(IT.TRAIT,v=>Array.isArray(v)?{title:v[0],tell:v[1]}:v));put('wearables',rows(IT.WEAR));put('mods',rows(MO.MOD));
put('names',{abilities:H.ABILITIES,skills:D.SKILLS,factions:ST.FACTIONS,ranks:B.RANKS,difficulty:ST.DIFFICULTY,xp:X.NEED});put('stage',rows(STAGE,v=>({...v})));
put('people',Object.entries(PEOPLE).map(([k,v])=>({Name:k,title:v[0],look:v[1]||null,role:ROLE[k]||null})));
// Every place as a grid. One square is 1.5 m. walk: 0 floor, 1 low cover, 2 high cover or wall. height in meters.
P.hull(false);const places=[...Object.values(P.PLACES),P.hull(true)].map(p=>{const m=p.map,h=m.length,w=m[0].length,walk=[],height=[];for(let y=0;y<h;y++){let a='',b=[];for(let x=0;x<w;x++){const c=m[y][x];a+=E.open(c)?'0':/[#PX]/.test(c)?'2':'1';b.push(+(E.up({map:m},x,y)||0).toFixed(3))}walk.push(a);height.push(b)}const flat=height.every(r=>r.every(v=>!v));
  return{Name:p.hull||p.id,title:p.name,style:p.style,bend:p.bend||0,width:w,depth:h,square:1.5,rows:[...m].map(r=>Array.isArray(r)?r.join(''):r),walk,height:flat?null:height,barrels:p.barrels||[],cover:(p.props||[]).map(q=>({piece:q.n,x:q.x,y:q.y,turn:q.r,scale:q.s})),doors:(P.WAYS[p.id]||[]).map(d=>({x:d[0],y:d[1],side:d[2],width:d[3],kind:d[4]||'rust'}))}});
P.hull(false);put('places',places);console.log(JSON.stringify(L));

// The people with no model of their own. In the browser they are sewn together from a recipe (game/wardrobe.js); Unreal gets the recipe, and the plain figure to dress or tint until each has a model.
{const{NAMED,HATS}=await import(new URL('../game/wardrobe.js',import.meta.url).href),hex=n=>n==null?null:'#'+n.toString(16).padStart(6,'0'),f=out+'looks.json',looks=JSON.parse(fs.readFileSync(f));let n=0;
 for(const l of looks){if(!/^fk-/.test(l.model||''))continue;const r=NAMED[l.model.slice(3)];if(!r)continue;n++;const kid=/child|small/.test(r.build||'');
  l.stand_in=kid?(r.sex==='f'?'p-girl':'p-boy'):r.sex==='f'?'p-town-f':'p-town-m';l.sewn={sex:r.sex,build:r.build,skin:hex(r.skin),hair:r.hair,hair_color:hex(r.dye),wear:r.wear.map(([g,c,p])=>({piece:g,color:hex(c),pattern:p})),beard:!!r.beard,hat:HATS[l.model.slice(3)]||null,stout:+(r.shape?.fat??r.fat??0).toFixed(2)}}
 // and anybody sewn who was added since the looks were last listed
 const have=new Set(looks.map(l=>l.Name)),row=(k,r)=>{const kid=/child|small/.test(r.build||'');return{Name:k,model:'fk-'+k,skeleton:'Meshy person',holds:null,size:r.size||1,reach:1,tint:null,stand_in:kid?(r.sex==='f'?'p-girl':'p-boy'):r.sex==='f'?'p-town-f':'p-town-m',sewn:{sex:r.sex,build:r.build,skin:hex(r.skin),hair:r.hair,hair_color:hex(r.dye),wear:r.wear.map(([g,c,p])=>({piece:g,color:hex(c),pattern:p})),beard:!!r.beard,hat:HATS[k]||null,stout:+(r.shape?.fat??r.fat??0).toFixed(2)}}};
 for(const k in NAMED)if(!have.has(k)&&NAMED[k]?.wear){looks.push(row(k,NAMED[k]));n++;L.sewn_added=(L.sewn_added||0)+1}
 fs.writeFileSync(f,JSON.stringify(looks,null,1));L.sewn_people=n}
// The side stories that the journal puts first
{const{PICKS}=await I('picks');put('picks',[...PICKS])}
console.log(JSON.stringify(L).slice(-60));

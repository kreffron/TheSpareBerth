// Fills bare walls: pipes and ducts up high, valves, lights, and shelves with things on them.
// Nothing here blocks a tile. Everything belongs to a stretch of wall and hides when that wall folds down for the camera.
import * as T from 'three';
const V3=T.Vector3,DIRS=[[0,-1],[0,1],[-1,0],[1,0]];
// high: [piece, height, how far out from the wall]. low: [piece, weight]. often: share of free wall tiles with something on the floor
const LOOKS={
  under:{high:[[['pipeh',2.46,.12],['thinh',2.8,.08]],[['thinh',2.5,.08],['thinh',2.66,.08],['pipeh',2.76,.3]],[['pipeh',2.5,.12]]],risers:.2,low:[['rack',3],['shelf2',2],['drum2',2],['drum3',2],['keg',1],['toolbox',1],['bookshelf',2],['ladder',1],['shelf0',1],['steps',1]],often:.3,fan:.07},
  works:{high:[[['duct',2.72,.34],['pipeh',2.46,.12]],[['duct',2.72,.34]],[['pipeh',2.5,.12],['pipeh',2.8,.12],['thinh',3.06,.08]]],risers:.26,low:[['toolchest',3],['rack',3],['shelf2',2],['drum3',2],['ladder',2],['steps',1],['toolbox',1]],often:.26,fan:.1},
  kestrel:{high:[[['tube',2.62,.24]],[['thinh',2.5,.08],['thinh',2.62,.08]]],risers:.05,low:[['rack',2],['bookshelf',2],['display',2],['drum2',2],['keg',2],['toolbox',1],['ladder',1]],often:.24,fan:.08},
  floor:{high:[[['tube',2.62,.24]],[]],risers:0,low:[['display',3],['bookshelf',2],['shelf0',3],['shelf3',2]],often:.3,fan:.06},
  ship:{high:[[['thinh',2.52,.08],['thinh',2.64,.08]],[['thinh',2.6,.08]],[]],risers:.05,low:[['shelf2',2],['toolbox',2],['shelf3',1],['display',1]],often:.1,fan:.06},
  cutter:{high:[[['pipeh',2.5,.12],['thinh',2.8,.08]],[['thinh',2.5,.08],['thinh',2.62,.08]]],risers:.1,low:[['rack',3],['toolbox',2],['drum3',1],['shelf2',1]],often:.16,fan:.08},
  moot:{high:[[['pipeh',2.9,.1]]],risers:0,low:[['shelf2',2],['toolbox',2],['drum2',2],['ladder',1]],often:.14,fan:0},
  garden:{high:[[['crown',3.4,.02]]],risers:0,low:[['urn',4],['chair',2]],often:.12,fan:0,hang:[['sconce',1]],hung:.2},
  grand:{high:[[['crown',3.4,.02]]],risers:0,low:[['urn',3],['side',3],['chair',4]],often:.16,fan:0,hang:[['sconce',4],['paint0',1],['paint1',1],['paint2',1],['paint3',1]],hung:.34},
  below:{high:[[['duct',2.72,.34],['pipeh',2.46,.12]],[['pipeh',2.5,.12],['pipeh',2.8,.12]],[['duct',2.72,.34]]],risers:.12,low:[['shelf2',3],['rack',2],['toolchest',1],['toolbox',1],['drum2',1],['ladder',1]],often:.16,fan:.08},
  wreck:{high:[[['pipeh',2.46,.12],['thinh',2.7,.08]],[['thinh',2.5,.08],['thinh',2.62,.08],['pipeh',2.7,.3]]],risers:.2,low:[['rack',2],['drum3',1],['shelf2',1],['toolbox',1]],often:.1,fan:.06},
  town:{high:[[['pipeh',2.24,.12]],[['thinh',2.3,.08],['thinh',2.18,.08]],[]],risers:.16,low:[['rack',2],['drum2',3],['drum3',3],['ladder',2],['keg',1],['steps',1],['toolbox',1],['acunit',2]],often:.24,fan:.1,lamp:.2},
};
const HALF={duct:.9,tube:.71,pipeh:.975,thinh:1,crown:1},DEEP={rack:.3,shelf2:.25,drum2:.26,drum3:.33,keg:.38,toolbox:.15,bookshelf:.3,ladder:.16,shelf0:.14,steps:.27,toolchest:.21,acunit:.4,display:.2,shelf3:.37,urn:.26,side:.2,chair:.36},SIZE={toolchest:1.25,toolbox:1.15,drum2:1.05};
// Shelf boards, as a share of the height, and how wide and deep they are
const BOARDS={rack:[[.1,.37,.625],1.9,.74,.44],shelf2:[[.03,.265,.5,.735],2.14,.48,.38],shelf0:[[.035,.19,.335,.475,.62,.765],2.08,.86,.18],bookshelf:[[.055,.21,.365,.51,.665,.82],2.06,1.18,.36]};
const COLORS=[0x7a2f2a,0x2f4a5c,0x4a5a3a,0xb09a6a,0x3a3430,0x8a5a34,0xc8bfa8,0x55606a];
export function dress(p,{lib,stage,above,wall,open,pos,blocks,TS,roof,lamps,W,H}){
  const look=(LOOKS[p.id]||LOOKS[p.style]),src=lib.dress?.scene;if(!src)return null;
  let seed=[...p.id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,17)>>>0||1;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=l=>{let n=R()*l.reduce((a,[,w])=>a+w,0);for(const[k,w]of l)if((n-=w)<0)return k;return l[0][0]};
  const put={},books=[],collars=[],c=new V3(),q=new T.Quaternion(),Y=new V3(0,1,0),add=(n,x,y,z,turn,sx=1,sy=sx,sz=sx,at=-1,need=2.1)=>(put[n]??=[]).push({m:new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromAxisAngle(Y,turn),new V3(sx,sy,sz)),at,need});
  const nearest=(x,z)=>{if(!blocks)return-1;let b=-1,d=9;blocks.list.forEach((w,i)=>{const e=Math.hypot(w[0]-x,w[1]-z);if(e<d){d=e;b=i}});return b};
  const door=(x,y)=>open(x,y)&&(wall(x-1,y)&&wall(x+1,y)||wall(x,y-1)&&wall(x,y+1)),plain=(x,y)=>p.grid[y]?.[x]==='.'&&open(x,y);
  if(look&&blocks){
    // every straight stretch of wall, seen from the side people stand on
    for(const[dx,dy]of DIRS){const flat=dy!==0,A=flat?H:W,B=flat?W:H;for(let a=0;a<A;a++){let run=[];const end=()=>{if(run.length>1)stretch(run,dx,dy,flat);run=[]};for(let b=0;b<B;b++){const x=flat?b:a,y=flat?a:b;if(open(x-dx,y-dy)&&(wall(x,y)||door(x,y))&&!door(x-dx,y-dy))run.push([x,y]);else end()}end()}}
    function stretch(run,dx,dy,flat){const turn=Math.atan2(-dx,-dy),set=look.high[Math.floor(R()*look.high.length)],along=flat?0:Math.PI/2;
      for(let i=0;i<run.length-1;i++){const[x,y]=run[i],[x2,y2]=run[i+1];pos(x,y,c);const ax=c.x,az=c.z;pos(x2,y2,c);const mx=(ax+c.x)/2,mz=(az+c.z)/2,at=nearest(mx,mz),solid=wall(x,y)&&wall(x2,y2);
        for(const[n,h0,o]of set){const h=n==='crown'&&roof?roof-.2:h0;add(n,mx-dx*(.13+o),h,mz-dy*(.13+o),along,TS/2/HALF[n]+.005,1,1,at,2.2);
          // where the wall bends away, the pipe turns into it: a collar over the open end
          if(n!=='crown')for(const k of[-1,1]){const j=i+k;let end=j<0||j>run.length-2;if(!end){pos(...run[j],c);const ex=c.x,ez=c.z;pos(...run[j+1],c);const g=nearest((ex+c.x)/2,(ez+c.z)/2);end=g>=0&&!!blocks.list[g].gone}if(end&&!blocks.list[at]?.gone)collars.push({x:mx-dx*(.13+o)+(flat?k*TS/2:0),y:h,z:mz-dy*(.13+o)+(flat?0:k*TS/2),flat,r:n==='duct'?.27:n==='tube'?.2:.09,sq:n==='duct',at});else if(n==='duct'||n==='tube')/* a plug, for when the next length folds away with its wall */collars.push({x:mx-dx*(.13+o)+(flat?k*(TS/2-.05):0),y:h,z:mz-dy*(.13+o)+(flat?0:k*(TS/2-.05)),flat,r:n==='duct'?.2:.155,at})}}
        if(!solid)continue;const jx=mx,jz=mz;
        if(R()<look.risers&&set.some(s=>s[0]==='pipeh')){const top=set.find(s=>s[0]==='pipeh')[1]+.1,cx=jx-dx*.25,cz=jz-dy*.25;add('pipev',cx,0,cz,turn,1,top/1.95,1,at,2.2);if(R()<.75)add('valve',cx,1.15,cz,turn,1.12,1.12,1.12,at,2.2)}
        else if(R()<look.fan)add('ventfan',jx-dx*.16,1.42,jz-dy*.16,turn,1.15,1.15,1,at,2.1);
        else if(look.hang&&i%2&&R()<look.hung*2){const k=pick(look.hang);add(k,jx-dx*.14,k==='sconce'?1.86:1.75,jz-dy*.14,turn,1,1,1,at,2.4)}
        else if(look.lamp&&R()<look.lamp)add('seclight',jx-dx*.32,1.75,jz-dy*.32,turn+Math.PI/2,1,1,1,at,2.1)}
      for(let i=1;i<run.length-1;i++){const[x,y]=run[i],fx=x-dx,fy=y-dy;if(!wall(x,y)||!plain(fx,fy)||!open(fx-dx,fy-dy)||DIRS.some(([a,b])=>door(fx+a,fy+b))||R()>look.often)continue;let n=pick(look.low);if(n==='shelf3'&&!(i<run.length-2&&plain(run[i+1][0]-dx,run[i+1][1]-dy)&&wall(...run[i+1])))n=look.low[0][0];
        pos(x,y,c);let mx=c.x,mz=c.z;if(n==='shelf3'){mx+=flat?TS/2:0;mz+=flat?0:TS/2}const d=.15+DEEP[n]*(SIZE[n]||1),px=mx-dx*d,pz=mz-dy*d,at=nearest(mx+(flat?.4:0),mz+(flat?0:.4)),k=SIZE[n]||1,wob=/drum|keg|toolbox/.test(n)?(R()-.5)*.8:0;add(n,px,0,pz,turn+wob,k,k,k,at,.9);
        if(/drum/.test(n)&&R()<.6)add(n==='drum2'?'drum3':'drum2',px+(flat?.62:-dx*.04),0,pz+(flat?-dy*.04:.62),R()*6,1,1,1,at,.9);
        if(BOARDS[n])stock(n,px,pz,turn,at);i++}}
    function stock(n,x,z,turn,at){const[hs,h,w,d]=BOARDS[n],s=Math.sin(turn),k=Math.cos(turn),set=(u,v)=>[x+u*k+v*s,z-u*s+v*k];for(const f of hs){const y=f*h+.012;
        if(n==='bookshelf'||n==='shelf0'){if(R()<.18)continue;let u=-w/2+R()*w*.3;const stop=w/2-R()*w*.35;while(u<stop){const t=.025+R()*.035,hh=.16+R()*.08,[a,b]=set(u+t/2,-d*.12);books.push({x:a,y:y+hh/2,z:b,turn,s:[t,hh,d*.62],c:COLORS[Math.floor(R()*8)],at});u+=t+.003}}
        else{let u=-w/2+.12;while(u<w/2-.1){const r=R();if(r<.2){u+=.2;continue}const[a,b]=set(u+.1,0);if(r<.42&&n==='rack'){add('toolbox',a+.05*k,y,b-.05*s,turn,.8,.8,.8,at,.9);u+=.4}else if(r<.55){add('torch',a,y,b,R()*6,1,1,1,at,.9);u+=.14}else if(r<.68){add('drill',a,y,b,turn+(R()-.5),1.1,1.1,1.1,at,.9);u+=.24}else if(r<.76){add('spanner',a,y,b,turn+R(),1,1,1,at,.9);u+=.16}else{const t=.14+R()*.16,hh=.12+R()*.2,[e,g]=set(u+t/2,0);books.push({x:e,y:y+hh/2,z:g,turn:turn+(R()-.5)*.2,s:[t,hh,.16+R()*.14],c:COLORS[3+Math.floor(R()*5)],at});u+=t+.05}}}}}
  }
  if(p.style==='town')for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!plain(x,y)||p.indoors(x,y))continue;pos(x,y,c);const n=R();if(n<.03)add('drain',c.x,.006,c.z,R()<.5?0:Math.PI/2);for(const[i,j]of DIRS)if(door(x+i,y+j)&&R()<.6)for(const k of[-1,1])add('bollard',c.x+(j?k*.95:i*.3),0,c.z+(i?k*.95:j*.3),0)}
  // A real fixture for every light in the room; work lights where there is no roof
  const glow=[];for(const[col,,,x,y,h]of p.style==='grand'?[]:lamps||[]){pos(x,y,c);if(roof){const n=p.style==='kestrel'||p.style==='ship'?'hanglamp':'cagelamp',turn=R()<.5?0:Math.PI/2,s=n==='hanglamp'?.62:.8,top=n==='hanglamp'?roof-1.34*s:roof-.25*s;(put[n]??=[]).push({m:new T.Matrix4().compose(new V3(c.x,top,c.z),q.clone().setFromAxisAngle(Y,turn),new V3(s,s,s)),up:true,at:-1});glow.push([c.x,top+(n==='hanglamp'?.015:.0),c.z,turn,n==='hanglamp'?[.2,.02,.2]:[.8,.02,.12],col])}
    else if(!roof&&p.style!=='town'){let best=null;for(let a=-3;a<4;a++)for(let b=-3;b<4;b++)if(plain(x+a,y+b)&&DIRS.some(([i,j])=>wall(x+a+i,y+b+j))){const e=a*a+b*b;if(!best||e<best[0])best=[e,x+a,y+b]}if(best){const[dx,dy]=DIRS.find(([i,j])=>wall(best[1]+i,best[2]+j));pos(best[1],best[2],c);const tx=c.x+dx*.5,tz=c.z+dy*.5,turn=Math.atan2(-dx,-dy);add('flood',tx,0,tz,turn+(R()-.5)*.5,1.25,1.25,1.25);const o=pick([['drum3',2],['toolbox',2],['ladder',1],['steps',1],['',2]]);if(o)add(o,tx+(dy?.85:0),0,tz+(dx?.85:0),turn+(o==='ladder'||o==='steps'?0:R()*3))}}}
  const made=[],hot=new Map();for(const n in put){const o=src.getObjectByName('d_'+n)||lib.grand?.scene.getObjectByName('g_'+n);if(!o){console.warn('No piece called',n);continue}o.updateMatrixWorld(true);const base=o.matrixWorld.clone().invert(),L=put[n];o.traverse(m=>{if(!m.isMesh)return;const local=base.clone().multiply(m.matrixWorld);let mat=m.material;if(/glass|arm_01_light/.test(mat.name)){mat=hot.get(mat)||hot.set(mat,Object.assign(mat.clone(),{emissive:new T.Color(0xffe2b0),emissiveIntensity:2.2})).get(mat)}
      const im=new T.InstancedMesh(m.geometry,mat,L.length);im.frustumCulled=false;im.receiveShadow=true;im.castShadow=/rack|shelf|drum|keg|chest|book|display|steps|flood/.test(n);L.forEach((s,i)=>im.setMatrixAt(i,s.full=s.m.clone().multiply(local)));(L[0].up?above:stage).add(im);if(!L[0].up)made.push({im,L:L.map(s=>({m:s.full,at:s.at,need:s.need,on:true}))})})}
  const unit=(list,mat,parent)=>{const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,list.length);im.userData.own=true;im.frustumCulled=false;parent.add(im);return im};
  if(books.length){const im=unit(books,new T.MeshStandardMaterial({roughness:.85}),stage),col=new T.Color();im.receiveShadow=true;made.push({im,L:books.map((b,i)=>{const m=new T.Matrix4().compose(new V3(b.x,b.y,b.z),new T.Quaternion().setFromAxisAngle(Y,b.turn),new V3(...b.s));im.setMatrixAt(i,m);im.setColorAt(i,col.set(b.c));return{m,at:b.at,need:.9,on:true}})})}
  if(collars.length){const im=new T.InstancedMesh(new T.CylinderGeometry(1,1,.07,20).rotateZ(Math.PI/2),new T.MeshStandardMaterial({color:0x3c4144,roughness:.5,metalness:.5}),collars.length);im.userData.own=true;im.frustumCulled=false;stage.add(im);made.push({im,L:collars.map((b,i)=>{const m=new T.Matrix4().compose(new V3(b.x,b.y,b.z),new T.Quaternion().setFromAxisAngle(Y,b.flat?0:Math.PI/2),new V3(1,b.r*1.15,b.r*1.15));im.setMatrixAt(i,m);return{m,at:b.at,need:2.2,on:true}})})}
  if(glow.length){const im=unit(glow,new T.MeshBasicMaterial({color:0xffffff}),above),col=new T.Color();glow.forEach((g,i)=>{im.setMatrixAt(i,new T.Matrix4().compose(new V3(g[0],g[1],g[2]),new T.Quaternion().setFromAxisAngle(Y,g[3]),new V3(...g[4])));im.setColorAt(i,col.set(g[5]).lerp(new T.Color(0xffffff),.55))})}
  const none=new T.Matrix4().makeScale(0,0,0);
  return now=>{for(const{im,L}of made){let dirty=false;for(let i=0;i<L.length;i++){const s=L[i],on=s.at<0||now[s.at]>=s.need;if(on!==s.on){s.on=on;im.setMatrixAt(i,on?s.m:none);dirty=true}}if(dirty)im.instanceMatrix.needsUpdate=true}}}

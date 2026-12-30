// Chicago’s streets, put together from the Downtown City MegaKit (Quaternius, CC0): each block is a shop front,
// a stack of windows with some of the lamps lit, and a cornice.
import * as T from 'three';import {bake} from './thrift.js';
const FACE=[[0,1,0],[1,0,Math.PI/2],[0,-1,Math.PI],[-1,0,-Math.PI/2]],CHUNK=24;
// [wide window (two bays), narrow window (one bay), shop window, door frame, door, cornice]
const KIND=[
  ['Brick_Inset_Window_Curved','Brick_Window_Square_Single','Trim_FirstFloor_Window_001','DoorFrame_Trim','Door_3','Cornice_Trim_Center'],
  ['Metal_Window','Metal_FullWindow','Metal_FirstFloor_Window','DoorFrame_Metal_Single','Door_3','Cornice_Metal_Center'],
  [null,'Trim_Window','Trim_FirstFloor_Window_001','DoorFrame_Wooden','Door_1','Cornice_Trim_Center'],
  ['Brick_RedWhite_DoubleWindow','Brick_Window_Trim_Single','Metal_FirstFloor_Window','DoorFrame_Wooden','Door_1','Cornice_Brick_Center'],
  [null,'Brick_Window_Trim','Trim_FirstFloor_Window_001','DoorFrame_Trim','Door_3','Cornice_Trim_Center'],
  ['Brick_Window_CurvedDouble','Brick_Window_Square_Single','Metal_FirstFloor_Window','DoorFrame_Metal_Single','Door_3','Cornice_Brick_Center']];
const SIGN=['PIEROGI','TAVERN','KEYS CUT','RECORDS','SHOES','PHARMACY','BOOKS','TAILOR','DINER','HARDWARE','RADIOS','FLORIST','BAKERY','LAUNDRY'],HUE=['#7a2a22','#1f4a3a','#22385a','#5a3a1c','#3a2a4a'];
const LAMPS=['#ffcf8a','#ffbf70','#ffe0ae','#ffd49a','#d8e6ff'].map(c=>new T.Color(c)),DARK=['#131a24','#1a2028','#10151e'].map(c=>new T.Color(c));
let mats=null;
function materials(kit,melt){if(mats)return mats;mats={};kit.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(mats[n])return;let m=o.material.clone();if(/FakeInterior/.test(n)){m=new T.MeshBasicMaterial({color:0xffffff});m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying float vTurn;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;vTurn=abs((instanceMatrix*vec4(normal,0.)).x)>abs((instanceMatrix*vec4(normal,0.)).z)?1.:0.;}');
    // Curtains and blinds upstairs; shelves, and what’s on them, down at the street
    q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying float vTurn;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}').replace('#include <color_fragment>',`#include <color_fragment>
      {float u=vTurn>.5?vP.z:vP.x,y=vP.y,k=1.;if(y<3.){float r=floor(y/.52),c=floor(u*4.6),h=hs(vec2(c,r)),f=fract(y/.52),x=fract(u*4.6);k=mix(.62,1.06,smoothstep(.2,2.5,y));if(f<.07)k*=.45;else if(y<2.1&&h>.28&&f<.2+h*.62&&x>.12&&x<.88)diffuseColor.rgb*=mix(vec3(.62,.42,.34),vec3(.42,.5,.62),hs(vec2(c+7.,r)))*.85;}
       else{float cell=floor(u*.75),h=hs(vec2(cell,floor(y/3.))),g=fract(y/3.);k=mix(.66,1.08,g);if(h>.62)k*=.84+.16*step(.35,fract(y*9.));else if(h>.3)k*=.82+.18*sin(u*34.+sin(u*9.)*2.);else if(g<.42&&hs(vec2(cell,9.))>.5)k*=.55;}
       diffuseColor.rgb*=k;}`)};m.customProgramCacheKey=()=>'citywindow'}
  else if(n==='MI_Glass')m=new T.MeshStandardMaterial({color:0x1a2028,roughness:.15,metalness:.3});
  else{m.metalness=0;m.roughness=/Metal/.test(n)?.7:.9;if(/RedBrick$/.test(n))m.color.set(0xc09a8c);if(/Pale/.test(n))m.color.set(0xe8d8c4);if(/Dark/.test(n))m.color.set(0x4a4c54);if(/Green/.test(n))m.color.set(0x5a7a68)}
  m.name=n;m.vertexColors=false;mats[n]=m;if(melt){const mine=/FakeInterior/.test(n)&&m.onBeforeCompile;melt(m);if(mine){const his=m.onBeforeCompile;m.onBeforeCompile=q=>{his?.(q);mine(q)};m.customProgramCacheKey=()=>'citywindow'}}});return mats}
export function blocks(p,{lib,stage,TS,W,H,wall,hash,melt,sign,skip}){const kit=lib.city.scene,M=materials(kit,melt),by={},X=x=>(x-W/2+.5)*TS,Z=y=>(y-H/2+.5)*TS,q=new T.Matrix4(),Q=new T.Quaternion(),up=new T.Vector3(0,1,0),signs=[],back=[];
  const put=(n,x,y,z,r,sx=1,sy=1,lamp=null,sz=1)=>{const k=n+'|'+Math.floor(x/CHUNK)+'|'+Math.floor(z/CHUNK);(by[k]??=[]).push([q.clone().compose(new T.Vector3(x,y,z),Q.setFromAxisAngle(up,r),new T.Vector3(sx,sy,sz)),lamp])};
  const glowing=k=>k>.56?LAMPS[Math.floor(k*97)%5].clone().multiplyScalar(.5+((k*31)%1)*.55):DARK[Math.floor(k*89)%3];let nth=0;
  FACE.forEach(([dx,dy,r],f)=>{const along=dx?'y':'x',U=dx?H:W,V=dx?W:H;for(let v=0;v<V;v++)for(let u=0;u<U;u++){const at=(i)=>{const x=dx?v:i,y=dx?i:v;return i>=0&&i<U&&wall(x,y)&&!wall(x+dx,y+dy)&&x+dx>=0&&y+dy>=0&&x+dx<W&&y+dy<H};if(!at(u))continue;let e=u;while(at(e+1))e++;
    for(let a=u;a<=e;){const left=e-a+1,k=hash(a*3.1+f*7,v*5.3),n=left<8?left:Math.min(left-3,4+Math.floor(k*4)),len=n*TS,mid=(a+a+n-1)/2,cx=dx?X(v)+dx*TS/2:X(mid),cz=dx?Z(mid):Z(v)+dy*TS/2,s=KIND[Math.floor(hash(v*1.7+f,a*2.9)*KIND.length*.999)],bays=Math.max(1,Math.round(len/2)),w=len/bays,rise=3+Math.floor(hash(a+9,v+f)*4),tx=Math.cos(r),tz=-Math.sin(r);
      const spot=o=>[cx+tx*o,cz+tz*o],door=bays>2?Math.floor(k*37)%bays:-1;
      for(let i=0;i<bays;i++){const[x,z]=spot(-len/2+(i+.5)*w),g=hash(i+a*3,v+f*2);if(i===door){put(s[3],x,0,z,r,w/2);put(s[4],x,.02,z,r,Math.min(1,w/2.1));back.push([x-Math.sin(r)*.34,z-Math.cos(r)*.34,r,w])}else put(s[2],x,0,z,r,w/2,1,glowing(.3+g*.8));
        for(let j=1;j<=rise;j++){if(s[0]&&i%2===0&&i+1<bays){const[x2,z2]=spot(-len/2+(i+1)*w);put(s[0],x2,j*3,z2,r,w/2,1,glowing(hash(i*5+j*11,a+v*3+f)))}else if(!s[0]||i%2===0)put(s[1],x,j*3,z,r,w/2,1,glowing(hash(i*7+j*13,a*2+v+f)));if(hash(i*3+j,a+v*7)>.93)put('Prop_ACUnit',x+Math.sin(r)*.16,j*3+.35,z+Math.cos(r)*.16,r)}
        put(s[5],x,(rise+1)*3,z,r,w/2)}
      if(bays>1&&!skip?.(cx,cz)){const[x,z]=spot(0);signs.push([SIGN[nth%SIGN.length],HUE[nth%HUE.length],x+Math.sin(r)*.3,z+Math.cos(r)*.3,r,Math.min(len*.62,3.4)]);nth++}a+=n}
    u=e}});
  // One street front is one piece for each material. Only the lit rooms behind the windows are still laid one by one, because each has its own lamp
  const block=new Map();for(const k in by){const l=by[k],[n,...cell]=k.split('|'),o=kit.getObjectByName(n);if(!o)throw new Error('No city piece called '+k);o.updateWorldMatrix(true,true);const inv=o.matrixWorld.clone().invert();o.traverse(c=>{if(!c.isMesh)return;const lit=/FakeInterior/.test(c.material.name),rel=inv.clone().multiply(c.matrixWorld);
    if(!lit){const key=cell.join('|')+'|'+c.material.name;(block.get(key)||block.set(key,{m:M[c.material.name],l:[]}).get(key)).l.push(...l.map(([mm])=>({geometry:c.geometry,matrix:mm.clone().multiply(rel)})));return}
    const im=new T.InstancedMesh(c.geometry,M[c.material.name],l.length);l.forEach(([mm,lamp],i)=>{im.setMatrixAt(i,q.multiplyMatrices(mm,rel));im.setColorAt(i,lamp||DARK[0])});im.computeBoundingSphere();im.receiveShadow=true;im.castShadow=false;stage.add(im)})}
  for(const{m,l}of block.values()){const o=new T.Mesh(bake(l),m);o.userData.own=true;o.receiveShadow=true;stage.add(o)}
  // a dim hallway behind each door, so that nobody sees through the building
  {const im=new T.InstancedMesh(new T.PlaneGeometry(1,3),new T.MeshBasicMaterial({color:0x3a2a1a}),back.length);im.userData.own=true;back.forEach(([x,z,r,w],i)=>im.setMatrixAt(i,q.clone().compose(new T.Vector3(x,1.5,z),Q.setFromAxisAngle(up,r),new T.Vector3(w,1,1))));im.computeBoundingSphere();stage.add(im)}
  for(const[t,bg,x,z,r,w]of signs){const o=sign(t,bg,w);o.position.set(x,2.75,z);o.rotation.y=r;stage.add(o)}}

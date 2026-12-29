// Cottages, put together from the Medieval Village kit two meters at a time, and set down wherever a village needs one.
import * as T from 'three';import {out as spot} from '../rules/where.js';
// [tile x, tile y, turn, width, depth, floors, 'brick' | 'plaster', more]
const SITES={
 stair:[[3.4,1.7,.62,4,6,2,'plaster'],[25.3,1.5,-.55,6,6,1,'brick'],[-1.8,6.6,.95,4,4,1,'brick']],
 door:[[26.8,1.1,-.62,4,6,2,'plaster'],[5,-3.6,.12,6,8,2,'brick'],[19.6,-4.4,-.08,4,6,1,'plaster'],[-3.2,6.2,1.35,4,6,1,'brick'],[33.6,6.8,-1.4,4,6,2,'plaster']],
 orchard:[[-3,3.4,1.2,4,6,1,'brick'],[5.6,-3.2,.1,6,6,1,'plaster'],[21.4,-3.6,-.1,4,6,2,'brick'],[31,4.2,-1.3,4,4,1,'plaster']],
 stones:[[21.6,-2.6,-.35,4,6,1,'brick']],
 causeway:[[3.2,-1.6,.15,4,6,2,'plaster'],[15.4,-3.4,0,4,4,1,'brick'],[29,-3.2,-.2,6,6,1,'brick']]
},EXTRA={door:[['Prop_Wagon',21.2,1.1,2.2]],stair:[['Prop_Wagon',7.4,2.6,.9]],orchard:[['Prop_Wagon',26.2,1.2,-1.1]]};
export const used=id=>!!SITES[id];
const rnd=s=>{let k=s*9301+49297;return()=>(k=(k*9301+49297)%233280)/233280};
// One house: a list of [piece, x, y, z, turn], with its door looking down +z
export function house(w,d,floors,kind,seed=1){const R=rnd(seed),out=[],brick=kind==='brick',W=brick?'Wall_UnevenBrick_':'Wall_Plaster_',big=brick?'Window_Wide_Round':'Window_Wide_Flat',door=brick?'Door_Round':'Door_Flat',lit=[];
  const side=(n,at)=>{for(let i=0;i<n;i++)at(i,(i-(n-1)/2)*2)};let doorDone=false;
  for(let f=0;f<floors;f++){const y=f*3,K=f?'Wall_Plaster_':W,up=f&&brick;
    const wall=(front,i,x,z,r,n)=>{let k='Straight';if(front&&!f&&!doorDone&&i===Math.floor((n-1)/2)){k=door;doorDone=true;out.push([brick?'Door_1_Round':'Door_2_Flat',x-.55*Math.cos(r),y,z+.55*Math.sin(r)-.06*Math.cos(r),r],[brick?'DoorFrame_Round_WoodDark':'DoorFrame_Flat_WoodDark',x,y,z,r])}
      else if(R()<(front?.85:.42)){k=up||!brick?'Window_Wide_Flat':big;out.push([k==='Window_Wide_Flat'?'Window_Wide_Flat1':'Window_Wide_Round1',x,y,z,r]);if(R()<.6)out.push([k==='Window_Wide_Flat'?'WindowShutters_Wide_Flat_Open':'WindowShutters_Wide_Round_Open',x,y,z,r]);if(R()<.55)lit.push([x,y+1.75,z,r])}
      else if((f||!brick)&&R()<.55)k='WoodGrid';out.push([(k==='Straight'||k==='WoodGrid'||/Flat/.test(k)&&f?K:W)+k,x,y,z,r])};
    side(w/2,(i,o)=>{wall(true,i,o,d/2,0,w/2);wall(false,i,-o,-d/2,Math.PI,w/2)});side(d/2,(i,o)=>{wall(false,i,w/2,-o,Math.PI/2,d/2);wall(false,i,-w/2,o,-Math.PI/2,d/2)});
    for(const[a,b,r]of[[1,1,0],[1,-1,Math.PI/2],[-1,-1,Math.PI],[-1,1,-Math.PI/2]])out.push([f||!brick?'Corner_Exterior_Wood':'Corner_Exterior_Brick',a*w/2,y,b*d/2,r])}
  const y=floors*3,size=w+'x'+d;out.push(['Roof_RoundTiles_'+size,0,y,0,0],['Roof_Front_Brick'+w,0,y,d/2,0],['Roof_Front_Brick'+w,0,y,-d/2,Math.PI],[R()>.5?'Prop_Chimney':'Prop_Chimney2',w*.24,y+w*.22,-d*.22,0]);
  if(R()<.7)out.push([R()<.5?'Prop_Vine1':'Prop_Vine4',-w/2+1,y-.7,d/2+.14,0]);return{parts:out,lit}}
export function build(p,{lib,stage,above,pos,TS,anim,melt,glow}){const kit=lib.village?.scene;if(!kit||!SITES[p.id])return;const by={},m4=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),c=new T.Vector3(),lamps=[],grounds=[];stage.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.attributes.position.count>900)grounds.push(o)});stage.updateMatrixWorld(true);const ray=new T.Raycaster(),land=(x,z)=>{ray.set(new T.Vector3(x,60,z),new T.Vector3(0,-1,0));const h=ray.intersectObjects(grounds,false)[0];return h?h.point.y:0};
  const k=.86,smoke=[];[...SITES[p.id].map(q=>[...spot(p.id,q[0],q[1]),...q.slice(2)]),...(p.homes||[])].forEach(([tx,ty,turn,w,d,f,kind],i)=>{pos(tx,ty,c);const h=house(w,d,f,kind,i*7+p.id.length*3+1),s=Math.sin(turn),n=Math.cos(turn),low=Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]].map(([a,b])=>land(c.x+(a*w/2*n+b*d/2*s)*k,c.z+(-a*w/2*s+b*d/2*n)*k)))-.06,O=new T.Matrix4().compose(new T.Vector3(c.x,low,c.z),new T.Quaternion().setFromAxisAngle(Y,turn),new T.Vector3(k,k,k));
    for(const[name,x,y,z,r]of h.parts)(by[name]??=[]).push(O.clone().multiply(m4.compose(new T.Vector3(x,y,z),q.setFromAxisAngle(Y,r),new T.Vector3(1,1,1)).clone()));for(const[x,y,z,r]of h.lit)lamps.push(O.clone().multiply(m4.compose(new T.Vector3(x-Math.sin(r)*.16,y,z-Math.cos(r)*.16),q.setFromAxisAngle(Y,r),new T.Vector3(1,1,1)).clone()));smoke.push(new T.Vector3(w*.24,f*3+w*.22+3.1,-d*.22).applyMatrix4(O))});
  for(const[name,tx,ty,r]of EXTRA[p.id]||[]){pos(...spot(p.id,tx,ty),c);(by[name]??=[]).push(new T.Matrix4().compose(new T.Vector3(c.x,land(c.x,c.z)-.03,c.z),new T.Quaternion().setFromAxisAngle(Y,r),new T.Vector3(.8,.8,.8)))}
  const mats=lib.village.melted||=new Map();for(const name in by){const src=kit.getObjectByName('v_'+name);if(!src)continue;src.updateMatrixWorld(true);src.traverse(o=>{if(!o.isMesh)return;let m=mats.get(o.material);if(!m){m=melt(o.material.clone());mats.set(o.material,m)}const im=new T.InstancedMesh(o.geometry,m,by[name].length);by[name].forEach((M,i)=>im.setMatrixAt(i,m4.multiplyMatrices(M,o.matrixWorld)));im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();stage.add(im)})}
  if(lamps.length){const g=new T.PlaneGeometry(1.05,1.15),im=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffc878}),lamps.length);lamps.forEach((M,i)=>im.setMatrixAt(i,M));im.computeBoundingSphere();im.userData.own=true;stage.add(im)}
  // Somebody has the fire lit
  const n=smoke.length*7,g=new T.InstancedMesh(new T.IcosahedronGeometry(.3,1),new T.MeshBasicMaterial({color:0xd8d6d0,transparent:true,opacity:.2,depthWrite:false}),n);g.frustumCulled=false;g.userData.own=true;above.add(g);const M=new T.Matrix4();anim.push(t=>{let i=0;for(const s of smoke)for(let j=0;j<7;j++){const a=((t*.16+j/7+s.x*.1)%1+1)%1,z=.35+a*1.5;M.makeScale(z,z,z).setPosition(s.x+a*1.6+Math.sin(t+j)*.15,s.y+a*3.4,s.z+Math.cos(t*.7+j)*.15);if(a>.94)M.makeScale(0,0,0);g.setMatrixAt(i++,M)}g.instanceMatrix.needsUpdate=true})}

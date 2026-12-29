// Bigger pieces from the scenery kits, set down where they belong: ferries and yachts, hull houses, church arches, mining trucks.
import * as T from 'three';import {out as spot} from '../rules/where.js';import * as Ice from './ice.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// place: [piece, x, y (in tiles; outside the map is fine), turn, size, height off the ground, tilt]
const AT={
  pier:[['h_ferry',4,-22,1.45,.8,2.4],['h_yacht',-6,16,.4,.75,-2.15],['h_yacht',20,22,-2.2,.7,-2.15],['h_yacht',9,26,2.6,.75,-2.15],['h_tug',28,17.5,1.2,2.6,-1.5],['h_row',14.5,16,.5,1.1,-1.4],['h_buoy',-5,10,0,1.2,-1.5],['h_terminal',46,3,-1.57,.62,0],['h_fishes',12.4,3.1,.4,.6],['h_anchor',19.6,4.2,.9,1.5,.05],['h_barrel',18.2,9.9,0,1.1]],
  strand:[['h_ferry',14,-17,1.75,.72,-3.1,.07],['h_dock',12.2,2.1,0,.8,-.5],['h_fishes',22.6,13.6,.5,.6],['h_fishes',7.6,8.2,2,.6],['h_anchor',9.6,6.5,.7,1.7,.05],['h_boat',26.6,12.2,.8,1.1,0,.5],['h_fishing',31.5,9,.4,1.3,-.3,.12]],
  skerry:[['h_hull1',-4.5,8,1.3,1.05,-.2],['h_hull3',36.5,5,-1.2,1.1,-.2],['h_hull1',14,-4.2,.15,1.1,-.2],['h_hull2',21,-5,-.3,1.1,-.2],['h_hull3',26,23,3,1,-.2],['h_boat',25.6,14.3,1.1,1.1,0,.4],['h_fishes',12.8,10.7,.8,.6],['h_lamp',20.6,11.4,0,1.15],['h_lamp',8,8.4,0,1.15]],
  flats:[['h_truck',16.6,6.2,.7,4.4],['h_trailer',12.2,11,-.4,4.4],['h_drill',28,-3,.3,3.4],['h_turbine',-3,-4,.6,3.6],['h_turbine',5,-7,.9,4],['h_turbine',33,-6,.3,3.8],['h_depot',34,8,-1.4,4],['h_lander',-6,9,.8,3.4],['h_solar',22.5,1.6,.3,2.6],['h_solar',24,1.6,.3,2.6]],
  nave:[['h_arch',9.2,1.75,.32,1.15],['h_arch',16.8,1.75,-.32,1.15],['h_door',13,16.55,Math.PI,1.12],['h_candles',11.2,2.4,0,.7],['h_candles',14.8,2.4,1,.7],['h_candles',23.4,5.2,0,.8],['h_candles',2.6,5.2,2,.8]],
library:[['h_books',.66,2.6,Math.PI/2,1],['h_books',.66,4.2,Math.PI/2,1],['h_books',.66,10,Math.PI/2,1],['h_books',23.34,2.6,-Math.PI/2,1],['h_books',23.34,4.4,-Math.PI/2,1],['h_books',23.34,10,-Math.PI/2,1],['h_candles',12,7.1,.5,.4,.78]],
  cloister:[['h_well',12,7,.3,1.25],['h_cart',20,5,.7,1.1]],
  meadow:[['h_stag',16,3,.4,.95]],
  river:[['h_tug',10,19,1.57,2.2,-2.4],['h_row',18,18.4,1.4,1,-2]]};
export const used=id=>!!AT[id];
const TINT={Stone:0xb9ac94,Main:0x8a857a,Black:0x5f5a52,Highlights:0xa8a294,Wood:0x6a4526,DarkWood:0x3a2415,Metal:0x3c4046,Metal_Light:0x7a8088,Candle:0xe8dcb8,Red_Roof:0x4a5058,Dark_Red_Roof:0x3a4048,Wood_Light:0x9a7048,Wood_Medium:0x7d5836,Wood_Dark:0x5e4028,Wood_Darker:0x4a3220,Straw:0xc8a85a,Burlap:0xa08c62,spacebits_texture:0xc4a48c};
let cache=null;
function mat(m,melt){cache??={};if(cache[m.name])return cache[m.name];const c=m.clone();c.metalness=Math.min(.35,c.metalness||0);c.roughness=Math.max(.45,c.roughness??.9);const k=Object.keys(TINT).find(k=>k===m.name);if(k)c.color.set(TINT[k]);if(/Light$|Candlelight|Lamp_White|Window$/.test(m.name)&&!/Metal|Wood|Stone|Gray/.test(m.name)){c.emissive=new T.Color(0xffb860);c.emissiveIntensity=1.1}melt?.(c);c.name=m.name;return cache[m.name]=c}
// On Tern, everything has snow on top
const cold={};function frosted(m,melt){return cold[m.name]??=Ice.snowy(mat(m,x=>x).clone(),1)}
export function moor(p,{lib,stage,TS,W,H,melt}){const list=AT[p.id];if(!list||!lib.harbor)return;const by={},q=new T.Matrix4(),src={};lib.harbor.scene.updateMatrixWorld(true);for(const o of lib.harbor.scene.children)src[o.name]=o;
  for(const[n,x,y,r=0,s=1,h=0,tilt=0]of[...list.map(q=>[q[0],...spot(p.id,q[1],q[2]),...q.slice(3)]),...(p.port||[])]){const o=src[n];if(!o)continue;const M=new T.Matrix4().compose(new T.Vector3((x-W/2+.5)*TS,h,(y-H/2+.5)*TS),new T.Quaternion().setFromEuler(new T.Euler(0,r,tilt,'YXZ')),new T.Vector3(s,s,s));
    o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry.clone();g.applyMatrix4(q.multiplyMatrices(M,m.matrixWorld));(by[m.material.name+(g.attributes.uv?'|u':'')+(g.attributes.color?'|c':'')+'|'+(x<0||y<0||x>=W||y>=H?'far':'')]??=[m.material,[]])[1].push(g.index?g.toNonIndexed():g)})}
  for(const k in by){const[m,l]=by[k],g=mergeGeometries(l);if(!g)continue;const o=new T.Mesh(g,p.style==='ice'?frosted(m):mat(m,melt));if(k.includes('|c'))o.material.vertexColors=true;o.castShadow=!k.endsWith('far');o.receiveShadow=true;o.userData.own=1;stage.add(o)}}

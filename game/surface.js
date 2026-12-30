// Real surfaces from ambientCG (CC0): colour, relief and shine, fetched the first time a room needs them.
import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
// Stone, cloth and earth are one dullness all over, so they come without a shine map: this is how dull. Carpets have no relief either.
export const DULL={bark:1,beige:1,cobble:.95,conc:.95,cut:.95,deck:.75,green:.38,hexb:.42,hext:.6,ice:.3,leaves:1,moss:1,navy:1,oldbrick:1,peel:.95,rock:1,sand:1,sett:.95,shore:1,snow:.9,soil:1,sootbrick:1,teal:1},SMOOTH=new Set(['beige','navy','teal']);
const got={},tex={},mats={},blank=()=>{const t=new T.DataTexture(new Uint8Array([168,168,168,255]),1,1);t.needsUpdate=true;return t};
const load=(f,col)=>tex[f]??=new Promise(ok=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(col)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;got[f]=t;ok(t)};i.onerror=()=>ok(null);i.src=`assets/light/f-${f}.webp`});
// A material with the real thing on it. flat: only a picture, no relief. The colour stands in until it arrives.
export function cover(n,{color=0xffffff,rough=1,metal=0,flat=false,bump=1,wait=0x8a8074}={}){const k=[n,color,rough,metal,bump].join();if(mats[k])return mats[k];const m=mats[k]=new T.MeshStandardMaterial({color:wait,roughness:flat?rough:(DULL[n]||1)*(DULL[n]?rough:1),metalness:metal});m.ready=Promise.all([load(n+'-c',true),flat?null:load(n+'-n'),flat||DULL[n]?null:load(n+'-r')]).then(([c,b,r])=>{if(c){m.map=c;m.color.set(color)}if(b){m.normalMap=b;m.normalScale.set(bump,bump)}if(r){m.roughnessMap=r;m.roughness=rough}m.needsUpdate=true});return m}
// The same pictures for a shader to look at
export function look(n){if(got[n+'-c'])return{value:got[n+'-c']};const u={value:blank()};load(n+'-c',false).then(t=>{if(t)u.value=t});return u}

// Bare rock with moss on whatever faces the sky. It goes over any material, and lies the same way whatever shape it's on.
const ROCK={};export const warm=()=>Promise.all(['rock-c','moss-c'].map(f=>load(f,false)));
export function craggy(m,{moss=.6,scale=.42}={}){const was=m.onBeforeCompile;m.onBeforeCompile=(q,r)=>{was?.call(m,q,r);q.uniforms.uRk=ROCK.rock??=look('rock');q.uniforms.uMs=ROCK.moss??=look('moss');
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRp,vRn;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 rq=vec4(transformed,1.);vec3 rn=objectNormal;\n#ifdef USE_INSTANCING\nrq=instanceMatrix*rq;rn=mat3(instanceMatrix)*rn;\n#endif\nvRp=(modelMatrix*rq).xyz;vRn=normalize(mat3(modelMatrix)*rn);}');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vRp,vRn;uniform sampler2D uRk,uMs;vec3 tri(sampler2D t,vec3 p,vec3 w){return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}float rkH,rkM;`)
  .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 n=normalize(vRn),w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 a=tri(uRk,vRp*${scale.toFixed(3)},w),b=tri(uRk,vRp*${(scale*.27).toFixed(3)}+.4,w);float l=dot(a,vec3(.33)),k=dot(b,vec3(.33));vec3 g=tri(uMs,vRp*.8,w);
rkM=smoothstep(${(.62-moss*.5).toFixed(3)},${(.95-moss*.35).toFixed(3)},n.y+(k-.4)*1.1+(l-.4)*.5);rkH=l*(1.-rkM*.6)+rkM*dot(g,vec3(.33))*.8;vec3 rock=diffuseColor.rgb*(.2+l*1.5)*(.5+k*1.1);rock*=.72+.28*smoothstep(-.6,.5,n.y);diffuseColor.rgb=mix(rock,g*vec3(.72,1.02,.5)*1.15,rkM);}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);vec2 dh=vec2(dFdx(rkH),dFdy(rkH));dh*=.12/(1.+(abs(dh.x)+abs(dh.y))*11.);normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}`)};
  m.customProgramCacheKey=()=>'crag'+moss+scale+(was?was.toString().length:0);m.flatShading=false;return m}
// A boulder: a ball with pieces struck off it, then weathered
export function boulder(k,sy=1){let s=k*7919+13;const R=()=>(s=(s*16807)%2147483647)/2147483647,P=Array.from({length:11},()=>{const a=R()*6.283,y=R()*2-1,c=Math.sqrt(1-y*y);return[Math.cos(a)*c,y,Math.sin(a)*c,.6+R()*.3]}),O=[R()*9,R()*9,R()*9];
  let g=new T.IcosahedronGeometry(1,8);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-4);const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i);let r=1.05;for(const p of P){const d=x*p[0]+y*p[1]+z*p[2];if(d>.05){const q=p[3]/d;r=r<q-.03?r:r>q+.03?q:(r+q)/2-.01}}const n=Math.sin(x*3.1+O[0])*Math.sin(y*3.7+O[1])*Math.sin(z*2.9+O[2])*.07+Math.sin(x*8+O[1]*3)*Math.sin(y*7+O[2])*Math.sin(z*9+O[0])*.03;r+=n;a.setXYZ(i,x*r,y*r*sy,z*r)}g.computeVertexNormals();return g}
// Turf, for lawns and meadows: worn in places, darker in others, and never the same twice across a field
export function turf(m){m.userData.turf=true;m.onBeforeCompile=q=>{q.uniforms.uMs=ROCK.moss??=look('moss');q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTp;').replace('#include <project_vertex>','#include <project_vertex>\nvTp=(modelMatrix*vec4(transformed,1.)).xyz;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTp;uniform sampler2D uMs;float tH(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}float tN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(tH(i),tH(i+vec2(1,0)),f.x),mix(tH(i+vec2(0,1)),tH(i+vec2(1,1)),f.x),f.y);}')
  .replace('#include <map_fragment>','#include <map_fragment>\n{vec3 a=texture2D(uMs,vTp.xz*.55).rgb,b=texture2D(uMs,vTp.zx*.16+.3).rgb;float l=dot(a,vec3(.33)),k=dot(b,vec3(.33)),p=tN(vTp.xz*.17)*.6+tN(vTp.xz*.5+7.)*.4;diffuseColor.rgb*=(.5+l*1.5)*(.72+k*.7)*mix(.68,1.18,smoothstep(.25,.75,p));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.35,1.08,.62),smoothstep(.58,.8,tN(vTp.xz*.29+31.))*.6);}')};m.customProgramCacheKey=()=>'turf';return m}

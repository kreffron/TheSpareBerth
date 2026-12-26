// Real surfaces from ambientCG (CC0): colour, relief and shine, fetched the first time a room needs them.
import * as T from 'three';
const tex={},mats={},blank=()=>{const t=new T.DataTexture(new Uint8Array([168,168,168,255]),1,1);t.needsUpdate=true;return t};
const load=(f,col)=>tex[f]??=new Promise(ok=>{const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(col)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;ok(t)};i.onerror=()=>ok(null);i.src=`assets/light/f-${f}.webp`});
// A material with the real thing on it. flat: only a picture, no relief. The colour stands in until it arrives.
export function cover(n,{color=0xffffff,rough=1,metal=0,flat=false,bump=1,wait=0x8a8074}={}){const k=[n,color,rough,metal,bump].join();if(mats[k])return mats[k];const m=mats[k]=new T.MeshStandardMaterial({color:wait,roughness:flat?rough:1,metalness:metal});m.ready=Promise.all([load(n+'-c',true),flat?null:load(n+'-n'),flat?null:load(n+'-r')]).then(([c,b,r])=>{if(c){m.map=c;m.color.set(color)}if(b){m.normalMap=b;m.normalScale.set(bump,bump)}if(r){m.roughnessMap=r;m.roughness=rough}m.needsUpdate=true});return m}
// The same pictures for a shader to look at
export function look(n){const u={value:blank()};load(n+'-c',false).then(t=>{if(t)u.value=t});return u}

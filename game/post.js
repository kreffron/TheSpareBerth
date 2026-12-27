// The last coat of varnish. The world is drawn once, and then: soft shade where things meet, a glow round anything bright,
// a background that falls out of focus when somebody’s talking, and a little color, like a print. Written for this game.
import * as T from 'three';
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const DEPTH=`uniform highp sampler2D tD;uniform mat4 iP;uniform vec2 nf;
vec2 snap(vec2 u){vec2 s=vec2(textureSize(tD,0));return (floor(u*s)+.5)/s;}
float dist(vec2 u){float z=texture2D(tD,snap(u)).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}`;
let R=null,quad,scene,cam,main,half,ao,ao2,blur,blur2,mips=[],M={},size=[0,0],on=true,sure=false;
const mat=(fs,u,defines={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,defines,depthTest:false,depthWrite:false,toneMapped:false});
const rt=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(1,Math.round(w)),Math.max(1,Math.round(h)),{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,...o});
function make(r){R=r;scene=new T.Scene();cam=new T.OrthographicCamera(-1,1,1,-1,0,1);quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;scene.add(quad);
  M.down=mat(`uniform sampler2D t;uniform vec2 px;uniform float cut;varying vec2 v;
void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-.5:.5,(i==0||i==2)?-.5:.5)*px;c+=min(texture2D(t,v+o).rgb,vec3(24.));}c*=.25;float l=max(c.r,max(c.g,c.b));if(cut>0.)c*=smoothstep(cut,cut*2.6,l);gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2()},cut:{value:0}});
  M.gauss=mat(`uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new T.Vector2()}});
  // Shade in the corners. Eleven looks round each spot, on a spiral that’s turned a different way for every pixel
  M.ao=mat(`${DEPTH}
uniform vec2 px;uniform float rad;varying vec2 v;
vec3 at(vec2 u){u=snap(u);float d=dist(u);vec4 q=iP*vec4(u*2.-1.,.5,1.);vec3 r=q.xyz/q.w;return r/-r.z*d;}
void main(){vec2 w=snap(v);float z=dist(w);if(z>60.){gl_FragColor=vec4(1.);return;}vec3 p=at(w);
 vec3 a=at(w+vec2(px.x,0.))-p,b=p-at(w-vec2(px.x,0.)),c=at(w+vec2(0.,px.y))-p,d=p-at(w-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
 vec2 g=mod(floor(gl_FragCoord.xy),4.);float B[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);float t=(B[int(g.x+g.y*4.)]+.5)/16.*6.2832,s=min(.1,rad/z*1.05),o=0.;float asp=px.x/px.y;
 for(int i=0;i<11;i++){float k=(float(i)+.6)/11.,e=t+float(i)*2.4;vec2 u=w+vec2(cos(e)*asp,sin(e))*s*k;vec3 q=at(u)-p;float l=dot(q,q);o+=max(0.,dot(q,n)-.012*z*.25-.01)/(l+.02)*max(0.,1.-l/(rad*rad))*1.1;}
 gl_FragColor=vec4(clamp(1.-o*.125,0.,1.));}`,{tD:{value:null},iP:{value:new T.Matrix4()},nf:{value:new T.Vector2()},px:{value:new T.Vector2()},rad:{value:.55}});
  M.soft=mat(`${DEPTH}
uniform sampler2D t;uniform vec2 px;varying vec2 v;void main(){float z=dist(v),s=0.,w=0.;for(int y=-2;y<2;y++)for(int x=-2;x<2;x++){vec2 u=v+(vec2(x,y)+.5)*px;float k=max(.02,1.-abs(dist(u)-z)*4./max(1.,z*.25));s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(s/w);}`,{tD:{value:null},iP:{value:null},nf:{value:null},t:{value:null},px:{value:new T.Vector2()}});
  // Out of focus: only what’s further off than whoever’s talking, and nobody near is allowed to smear into it
  M.lens=mat(`${DEPTH}
uniform sampler2D t;uniform vec2 px;uniform vec2 foc;varying vec2 v;float coc(float d){return clamp((d-foc.x)/foc.y,0.,1.);}
void main(){float me=coc(dist(v));vec3 c=texture2D(t,v).rgb;float w=1.;for(int i=0;i<22;i++){float k=sqrt((float(i)+.5)/22.),e=float(i)*2.39996;vec2 u=v+vec2(cos(e),sin(e))*k*px*6.;float q=coc(dist(u)),g=smoothstep(k-.35,k+.1,q);vec3 s=min(texture2D(t,u).rgb,vec3(9.));c+=s*g;w+=g;}gl_FragColor=vec4(c/w,me);}`,{tD:{value:null},iP:{value:null},nf:{value:null},t:{value:null},px:{value:new T.Vector2()},foc:{value:new T.Vector2(6,6)}});
  M.end=new T.ShaderMaterial({vertexShader:VS,depthTest:false,depthWrite:false,toneMapped:true,defines:{},uniforms:{t:{value:null},tA:{value:null},tL:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},glow:{value:.5},shade:{value:1},lens:{value:0},foc:{value:M.lens.uniforms.foc.value},tD:{value:null},iP:{value:null},nf:{value:null},time:{value:0},warm:{value:1.1}},
    fragmentShader:`${DEPTH}
uniform sampler2D t,tA,tL,b0,b1,b2;uniform float glow,shade,lens,time,warm; // warm: how open the shutter is
uniform vec2 foc;varying vec2 v;
void main(){vec3 c=texture2D(t,v).rgb;
#ifdef AO
 float a=mix(1.,texture2D(tA,v).r,shade);float l=max(c.r,max(c.g,c.b));a=mix(a,1.,smoothstep(.9,2.2,l));c*=mix(vec3(a),vec3(1.),vec3(.0,.03,.07)*(1.-a));
#endif
#ifdef LENS
 if(lens>.01){float k=clamp((dist(v)-foc.x)/foc.y,0.,1.)*lens;vec4 q=texture2D(tL,v);c=mix(c,q.rgb,smoothstep(.02,.32,k));}
#endif
 c*=warm;vec3 g=texture2D(b0,v).rgb*.5+texture2D(b1,v).rgb*.32+texture2D(b2,v).rgb*.26;c+=g*glow;
 vec2 q=v-.5;c*=1.-dot(q,q)*.42;
 vec3 raw=c/warm;bool sky=texture2D(tD,snap(v)).x>.99999;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 if(sky)gl_FragColor.rgb=raw;
 #include <colorspace_fragment>
 vec3 o=gl_FragColor.rgb;float y=dot(o,vec3(.299,.587,.114));o=mix(vec3(y),o,1.07);o=mix(o,o*o*(3.-2.*o),.16);o+=mix(vec3(-.004,.001,.008),vec3(.008,.003,-.006),smoothstep(.1,.8,y));
 float n=fract(sin(dot(gl_FragCoord.xy+mod(time,7.)*31.,vec2(12.9898,78.233)))*43758.5453)-.5;o+=n*.014;gl_FragColor=vec4(o,1.);}`});
}
function fit(w,h){if(size[0]===w&&size[1]===h)return;size=[w,h];for(const x of[main,half,ao,ao2,blur,blur2,...mips.flat()])x?.dispose();main=rt(w,h,{samples:4,depthBuffer:true,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});half=rt(w/2,h/2);ao=rt(w/2,h/2,{type:T.UnsignedByteType});ao2=rt(w/2,h/2,{type:T.UnsignedByteType});blur=rt(w/2,h/2);mips=[4,8,20].map(k=>[rt(w/k,h/k),rt(w/k,h/k)])}
const pass=(m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(scene,cam)};
export const enable=v=>on=v;export const ready=()=>on;
// tier 2: everything. tier 1: the glow and the color. tier 0: straight to the screen, as it always was. focus: how far off the person talking is, or 0
const buf=new T.Vector2();export function render(r,world,eye,{tier=2,focus=0,time=0,shade=1,lift=1}={}){if(!on||!tier||!r.capabilities.isWebGL2){r.render(world,eye);return}
  try{if(R!==r){if(!r.extensions.has('EXT_color_buffer_half_float')&&!r.extensions.has('EXT_color_buffer_float'))throw Error('no room for it on this phone');make(r)}r.getDrawingBufferSize(buf);fit(buf.x,buf.y);const w=buf.x,h=buf.y,u=M.end.uniforms,auto=r.autoClear,fine=tier>1;
  r.setRenderTarget(main);if(!sure){const g=r.getContext();if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('this phone can’t draw to it');sure=true}r.render(world,eye);const nf=M.ao.uniforms.nf.value.set(eye.near,eye.far),iP=eye.projectionMatrixInverse,D=main.depthTexture;const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;
  if(fine){const a=M.ao.uniforms;a.tD.value=D;a.iP.value=iP;a.px.value.set(2/w,2/h);pass(M.ao,ao);const s=M.soft.uniforms;s.tD.value=D;s.nf.value=nf;s.t.value=ao.texture;s.px.value.set(2/w,2/h);pass(M.soft,ao2)}
  const d=M.down.uniforms;d.t.value=main.texture;d.px.value.set(1/w,1/h);d.cut.value=0;pass(M.down,half);
  let from=half,fw=w/2,fh=h/2,first=true;for(const[a,b]of mips){d.t.value=from.texture;d.px.value.set(2/fw,2/fh);d.cut.value=first?1.05:0;pass(M.down,a);const g=M.gauss.uniforms;g.t.value=a.texture;g.d.value.set(1/a.width,0);pass(M.gauss,b);g.t.value=b.texture;g.d.value.set(0,1/a.height);pass(M.gauss,a);from=a;fw=a.width;fh=a.height;first=false}
  const lens=fine&&focus>0;if(lens){const l=M.lens.uniforms;l.tD.value=D;l.nf.value=nf;l.t.value=half.texture;l.px.value.set(1/h*(h/w)*(h/720),1/h*(h/720));l.foc.value.set(focus+.9,Math.max(3.2,focus*1.5));pass(M.lens,blur)}
  if(!!M.end.defines.AO!==fine){M.end.defines=fine?{AO:1,LENS:1}:{};M.end.needsUpdate=true}
  u.t.value=main.texture;u.tA.value=ao2.texture;u.tL.value=blur.texture;u.b0.value=mips[0][0].texture;u.b1.value=mips[1][0].texture;u.b2.value=mips[2][0].texture;u.tD.value=D;u.nf.value=nf;u.lens.value=lens?1:0;u.shade.value=shade;u.warm.value=lift*1.1;u.time.value=time;pass(M.end,null);r.shadowMap.autoUpdate=sh;r.autoClear=auto}
  catch(e){on=false;console.warn('The finish is off: '+e.message);r.setRenderTarget(null);r.render(world,eye)}}

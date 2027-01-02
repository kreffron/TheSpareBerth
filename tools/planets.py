# Paints the three worlds of Act 2 as flat maps to wrap round a sphere (2048 x 1024, longitude across, latitude down, no seam).
# python3 tools/planets.py  →  unreal/Reference/planets/<world>.jpg, <world>-lights.jpg (what glows on the night side) and <world>-rough.jpg (white is rough, black is shiny)
import numpy as np,os
from PIL import Image,ImageFilter
W,H=2048,1024;OUT=os.path.join(os.path.dirname(__file__),'..','unreal','Reference','planets')
lon=(np.arange(W)+.5)/W*2*np.pi-np.pi;lat=np.pi/2-(np.arange(H)+.5)/H*np.pi;LON,LAT=np.meshgrid(lon,lat)
X=np.cos(LAT)*np.cos(LON);Y=np.sin(LAT);Z=np.cos(LAT)*np.sin(LON)
def hash3(i,j,k,seed):
    n=(i*374761393+j*668265263+k*2147483647+seed*974711)&0xffffffff;n=(n^(n>>13))*1274126177&0xffffffff;return((n^(n>>16))&0xffff)/65535.
def vnoise(x,y,z,seed):
    xi,yi,zi=np.floor(x).astype(np.int64),np.floor(y).astype(np.int64),np.floor(z).astype(np.int64);xf,yf,zf=x-xi,y-yi,z-zi
    u,v,w=[t*t*(3-2*t) for t in(xf,yf,zf)];r=0
    for dx in(0,1):
        for dy in(0,1):
            for dz in(0,1):r=r+hash3(xi+dx,yi+dy,zi+dz,seed)*(u if dx else 1-u)*(v if dy else 1-v)*(w if dz else 1-w)
    return r
def fbm(freq,seed,oct=6,gain=.5,ridge=False,warp=0):
    x,y,z=X*freq,Y*freq,Z*freq
    if warp:
        x=x+warp*(vnoise(X*freq*.7+9,Y*freq*.7,Z*freq*.7,seed+50)-.5);y=y+warp*(vnoise(X*freq*.7,Y*freq*.7+9,Z*freq*.7,seed+51)-.5);z=z+warp*(vnoise(X*freq*.7,Y*freq*.7,Z*freq*.7+9,seed+52)-.5)
    r=0;a=1;t=0
    for o in range(oct):
        n=vnoise(x*2**o+17*o,y*2**o,z*2**o,seed+o);n=1-np.abs(2*n-1) if ridge else n;r=r+a*n;t+=a;a*=gain
    return r/t
ss=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
def mix(a,b,t):t=t[...,None];return a*(1-t)+b*t
col=lambda h:np.array([int(h[i:i+2],16) for i in(0,2,4)],float)/255
def save(name,rgb,blur=0):
    im=Image.fromarray((np.clip(rgb,0,1)*255).astype(np.uint8));im=im.filter(ImageFilter.GaussianBlur(blur)) if blur else im;im.save(os.path.join(OUT,name),quality=92);print(name,im.size)
def gray(name,g,blur=0):save(name,np.repeat(g[...,None],3,2),blur)

# ---------- Ombra: one face always to its sun. Dry terraces in the light, a forest in the dark, and a narrow green band between ----------
def ombra():
    day=X                                            # +1 under the sun, -1 at midnight: the sun stands over longitude 0
    n=fbm(3,1,6,warp=.8);m=fbm(9,2,5,ridge=True);f=fbm(22,3,4)
    dry=mix(col('c9a46a'),col('8a5a34'),ss(.35,.75,n));dry=mix(dry,col('e2c79a'),ss(.55,.9,m)*.5)          # dust, rock, pale salt
    band=ss(-.16,.12,day)*(1-ss(.12,.36,day))                                                                # the terminator
    green=mix(col('4f6b2e'),col('86984a'),ss(.3,.8,f));terr=(np.sin((LAT*40+n*6))*.5+.5)**6                    # terraces read as thin contour lines
    green=mix(green,col('2c3a1c'),terr*.55)
    wood=mix(col('0f1a14'),col('1d3226'),ss(.3,.8,fbm(14,4,5)));wood=mix(wood,col('08100c'),ss(.5,.9,m)*.6)   # the old wood: nearly black
    rgb=mix(wood,green,ss(-.22,-.02,day));rgb=mix(rgb,dry,ss(.1,.34,day))
    mere=ss(.62,.7,fbm(5,7,5,warp=.6))*(1-ss(-.5,-.1,day))*ss(-.95,-.6,day)                                 # a black lake or two, well into the dark
    rgb=mix(rgb,col('050809'),mere)
    cap=ss(.93,.985,np.abs(Y)+.04*(n-.5));rgb=mix(rgb,col('d9d4c8'),cap*.6)
    save('ombra.jpg',rgb)
    lights=np.zeros((H,W));rng=np.random.default_rng(5)
    for _ in range(90):                                                                                      # farm lamps along the green band, a few in the wood
        la=rng.uniform(-.9,.9);lo=rng.choice([1,-1])*(np.pi/2+rng.normal(0,.06));d=np.arccos(np.clip(np.sin(la)*Y+np.cos(la)*(np.cos(lo)*X+np.sin(lo)*Z),-1,1));lights+=np.exp(-(d/.006)**2)*rng.uniform(.4,1)
    for _ in range(13):
        la=rng.uniform(-.5,.5);lo=np.pi+rng.normal(0,.5);d=np.arccos(np.clip(np.sin(la)*Y+np.cos(la)*(np.cos(lo)*X+np.sin(lo)*Z),-1,1));lights+=np.exp(-(d/.004)**2)*.5
    save('ombra-lights.jpg',np.clip(lights,0,1)[...,None]*col('ffd9a0'))
    gray('ombra-rough.jpg',np.clip(.85-mere*.7,0,1))
# ---------- Tern: ice all the way round, cracked, with one town ----------
def tern():
    n=fbm(2.5,11,6,warp=.7);r=fbm(7,12,6,ridge=True,warp=.5);fine=fbm(30,13,4,ridge=True)
    ice=mix(col('e9f1f6'),col('b9d3e2'),ss(.35,.7,n));ice=mix(ice,col('ffffff'),ss(.6,.85,fbm(5,14,5))*.6)
    crack=ss(.86,.97,r)+ss(.9,.98,fine)*.5;ice=mix(ice,col('5e8fae'),np.clip(crack,0,1)*.8)               # leads: darker blue lines
    sea=ss(.7,.78,fbm(3.2,15,5,warp=.9))*ss(.0,.3,1-np.abs(Y));ice=mix(ice,col('17324a'),sea*.85)          # a little open water near the middle
    sh=fbm(16,16,4);ice=ice*(0.93+.1*sh[...,None])
    save('tern.jpg',ice)
    la,lo=.55,.4;d=np.arccos(np.clip(np.sin(la)*Y+np.cos(la)*(np.cos(lo)*X+np.sin(lo)*Z),-1,1))
    save('tern-lights.jpg',np.clip(np.exp(-(d/.012)**2)+.5*np.exp(-(d/.03)**2),0,1)[...,None]*col('ffc27a'))  # Skerry: the only light on it
    gray('tern-rough.jpg',np.clip(.55-crack*.2-sea*.45+.2*sh,0,1))
# ---------- Brendan's Rest: nearly all sea ----------
def rest():
    h=fbm(2.2,21,7,warp=.9);land=ss(.69,.715,h);shelf=ss(.6,.7,h)
    deep=mix(col('0b2a44'),col('123f63'),ss(.3,.7,fbm(4,22,5)));sea=mix(deep,col('2f7f8f'),shelf*.8)
    g=fbm(18,23,5);isle=mix(col('5f7a45'),col('8a8f62'),ss(.3,.8,g));isle=mix(isle,col('b8ad8a'),ss(.715,.74,h)*0+ss(.78,.86,h))   # green, then stone on the heights
    beach=ss(.69,.7,h)*(1-ss(.7,.72,h));rgb=mix(sea,isle,land);rgb=mix(rgb,col('d9cfa8'),beach*.8)
    cap=ss(.93,.99,np.abs(Y)+.08*(h-.5));rgb=mix(rgb,col('eef2f4'),cap)
    save('rest.jpg',rgb)
    cl=fbm(3.5,24,6,warp=1.6);c2=fbm(9,25,5,warp=.8);cloud=np.clip(ss(.52,.78,cl)*.9+ss(.6,.85,c2)*.35,0,1)
    gray('rest-clouds.jpg',cloud)                                                                            # a second sphere, just outside the first, turning a little faster
    la,lo=-.0518,-.4958;d=np.arccos(np.clip(np.sin(la)*Y+np.cos(la)*(np.cos(lo)*X+np.sin(lo)*Z),-1,1))
    save('rest-lights.jpg',np.clip(np.exp(-(d/.008)**2),0,1)[...,None]*col('ffe2b0'))                        # the Door's lamp, and nothing else
    gray('rest-rough.jpg',np.clip(.12+land*.75,0,1))
os.makedirs(OUT,exist_ok=True);ombra();tern();rest()

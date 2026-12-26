# Turn the previews into what the game loads: small light maps (HDR, packed in a lossless picture) and two skies.
import cv2,numpy as np,os
from PIL import Image
I='/home/claude/assets/hdri/';O='/home/claude/scifi-rpg/assets/light/';os.makedirs(O,exist_ok=True)
def load(n): 
    k=np.load(I+n+'.npy').astype(np.float32);return np.nan_to_num(k,posinf=60000)[...,::-1].copy()   # RGB
lum=lambda k:k@np.array([.21,.72,.07],np.float32)
# name: source, tint, how much colour to keep, colour kept below the horizon, brightest highlight allowed (times the average)
E={'ship':('artist_workshop',(1.08,1,.9),.75,.8,20),'bay':('hangar_interior',(1.03,1,.96),.9,.9,14),'town':('belfast_sunset_puresky',(1.32,.95,.62),.7,.5,12),
 'mine':('workshop',(1.15,.97,.82),.45,.5,60),'under':('industrial_pipe_and_valve_01',(1.12,1,.92),.7,.7,22),'works':('industrial_workshop_foundry',(.97,1.01,1.03),.6,.08,12),
 'kestrel':('university_workshop',(1,.98,1.06),.7,.7,20),'cutter':('industrial_pipe_and_valve_02',(.92,1,1.16),.5,.5,14),'flats':('qwantani_night_puresky',(1.1,.98,.92),.8,.5,14),'space':('kloppenheim_02_puresky',(1,1,1.04),.7,.6,90)}
FILL={'ship':.25,'bay':.32,'town':.4,'mine':.4,'under':.35,'works':.3,'kestrel':.25,'cutter':.4,'flats':.4,'space':.3}
tot=0
for n,(src,tint,keep,low,top) in E.items():
    k=load(src);w=np.sin((np.arange(1024)+.5)/1024*np.pi)[:,None];L=lum(k);a=(L*w).sum()/(w.sum()*2048);k/=a
    k*=np.minimum(1,top/np.maximum(lum(k),1e-6))[...,None];k=cv2.resize(k,(256,128),interpolation=cv2.INTER_AREA)
    s=np.full((128,1,1),keep,np.float32);s[64:]=low*1.;k=lum(k)[...,None]*(1-s)+k*s;k*=np.array(tint,np.float32)
    # soften: some of the light comes from everywhere, as it would after a few bounces
    w=np.sin((np.arange(128)+.5)/128*np.pi)[:,None];avg=(k*w[...,None]).sum((0,1))/(w.sum()*256);k=k*(1-FILL[n])+avg*FILL[n]
    k/=(lum(k)*w).sum()/(w.sum()*256);k=np.maximum(k,1e-5)
    e=np.ceil(np.log2(k.max(-1)));m=np.clip(np.round(k/np.exp2(e)[...,None]*255),0,255).astype(np.uint8);x=np.repeat(np.clip(e+128,0,255).astype(np.uint8)[...,None],3,-1)
    f=O+n+'.webp';Image.fromarray(np.vstack([m,x])).save(f,lossless=True,quality=100,method=6,exact=True);tot+=os.path.getsize(f)
print('light maps',tot//1024,'KB')
aces=lambda x:np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
def sky(name,src,gain,keep,grade,bottom,cap=.5,horizon=.0,q=90):
    k=load(src)
    if 'night' in src: k=np.dstack([cv2.GaussianBlur(cv2.medianBlur(np.minimum(k[...,c],30).astype(np.float32),5),(0,0),5) for c in range(3)])   # the game draws its own stars
    w=np.sin((np.arange(1024)+.5)/1024*np.pi)[:,None];a=(lum(k)[:500]*w[:500]).sum()/(w[:500].sum()*2048);k=k/a*gain;L=lum(k)[...,None];k=k*(np.minimum(L,cap)+(1-np.exp(-np.maximum(L-cap,0)*1.2))*cap*.9)/np.maximum(L,1e-6)
    k=lum(k)[...,None]*(1-keep)+k*keep;t=np.linspace(0,1,1024)[:,None,None];g=np.zeros((1024,1,3),np.float32)
    for c in range(3): g[:,0,c]=np.interp(t[:,0,0],[p for p,_ in grade],[v[c] for _,v in grade])
    k=aces(k*g)**(1/2.2);b=np.clip((t-.5-horizon)/.035,0,1);k=k*(1-b)+(np.array(bottom,np.float32)/255)*b
    n=np.random.default_rng(3).normal(0,1.1,k.shape[:2]+(1,));f=O+name+'.webp';Image.fromarray(np.clip(k*255+n,0,255).astype(np.uint8)).save(f,quality=q,method=6);print(name,os.path.getsize(f)//1024,'KB')
sky('sky-town','belfast_sunset_puresky',.34,.75,[(0,(.55,.30,.34)),(.3,(.95,.48,.36)),(.46,(1.7,.86,.42)),(.5,(1.9,.95,.42)),(1,(1,.6,.4))],(58,32,24),cap=.3)
sky('sky-flats','qwantani_night_puresky',.045,.85,[(0,(1.1,.95,1.05)),(.3,(1.1,.85,.85)),(.46,(1.5,.82,.55)),(.5,(1.6,.8,.5)),(1,(1,.6,.4))],(26,16,13),cap=.075)
ims=[cv2.resize(cv2.imread(O+f'sky-{n}.webp'),(1400,700)) for n in['town','flats']];cv2.imwrite('shots/skies.png',np.vstack(ims))

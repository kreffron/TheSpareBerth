# Turn the previews into what the game loads: small light maps (HDR, packed in a lossless picture) and two skies.
import cv2,numpy as np,os
from PIL import Image
I='/home/claude/assets/hdri/';O='/home/claude/scifi-rpg/assets/light/';os.makedirs(O,exist_ok=True)
def load(n): 
    k=np.load(I+n+'.npy').astype(np.float32);return np.nan_to_num(k,posinf=60000)[...,::-1].copy()   # RGB
lum=lambda k:k@np.array([.21,.72,.07],np.float32)
# name: source, tint, how much colour to keep, colour kept below the horizon, brightest highlight allowed (times the average)
E={'ball':('ballroom',(1.06,1,.92),.8,.7,24),'music':('music_hall_02',(1.12,1,.86),.75,.6,24),'cloister':('historic_cloister_passage',(1.02,1,.97),.7,.6,18),'station':('hamburg_hbf',(1.03,1,.96),.65,.55,16),'overcast':('overcast_soil',(1.1,1,.88),.7,.6,10),'snow':('pylons',(.96,1,1.06),.65,.6,10)}
FILL={k:.25 for k in E}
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

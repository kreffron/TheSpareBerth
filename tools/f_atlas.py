import json
from PIL import Image,ImageFilter
import numpy as np
L=json.load(open('/tmp/imp/list1.json'))+json.load(open('/tmp/imp/list2.json'))+[q for q in json.load(open('/tmp/imp/list3.json')) if q[0]!='shrub_01_a' and 'tall_a' not in q[0]];S={'fir_sapling_':1,}
it=[]
for n,v,w,h,ww,hh in L:
    m=Image.open(f'/tmp/imp/{n}_{v}.png').convert('RGBA');k=.62 if w>256 else .56
    if 'jacaranda' in n:k=.64
    m=m.resize((round(w*k),round(h*k)),Image.LANCZOS);a=np.asarray(m).astype(np.float32)
    ys,xs=np.where(a[...,3]>20);x0,x1,y0=xs.min(),xs.max()+1,ys.min();W,H=m.size
    # keep the middle where the trunk stands: crop evenly
    r=max(W/2-x0,x1-W/2);x0=int(max(0,W/2-r-1));x1=int(min(W,W/2+r+1));y0=max(0,y0-1);m=m.crop((x0,y0,x1,H))
    it.append([n,v,m,(x1-x0)/W*ww,(H-y0)/H*hh])
it.sort(key=lambda t:-t[2].size[1]);AW=2048;x=y=row=0;P=[]
for n,v,m,ww,hh in it:
    if x+m.size[0]+4>AW:x=0;y+=row+4;row=0
    P.append((n,v,m,x,y,ww,hh));x+=m.size[0]+4;row=max(row,m.size[1])
AH=(y+row+3)//4*4;A=Image.new('RGBA',(AW,AH));J={}
for n,v,m,x,y,ww,hh in P:
    A.paste(m,(x,y));J.setdefault(n.replace('_LOD0','').replace('_sapling',''),[None,None])[v]=[round(q,4) for q in(x/AW,1-(y+m.size[1])/AH,m.size[0]/AW,m.size[1]/AH)]+[round(ww,2),round(hh,2)]
# bleed colour outward so edges don't go dark
a=np.asarray(A).astype(np.float32);al=a[...,3:]/255;c=a[...,:3]*al
for r in(1,2,4,8):
    im=Image.fromarray(np.clip(np.concatenate([a[...,:3]*(al>0),al*255],-1),0,255).astype(np.uint8))
    b=np.asarray(im.filter(ImageFilter.GaussianBlur(r))).astype(np.float32);w=b[...,3:]/255;f=np.where(w>.004,b[...,:3]/np.maximum(w,.004),0);m=(al<=0)&(a[...,:3].sum(-1,keepdims=True)==0)&(w>.004);a[...,:3]=np.where(m,np.clip(f,0,255),a[...,:3])
out=Image.fromarray(np.concatenate([a[...,:3],al*255],-1).astype(np.uint8));out.save('/home/claude/scifi-rpg/assets/light/trees.webp',quality=70,alpha_quality=60,method=6,exact=True);import os
print(AW,AH,os.path.getsize('/home/claude/scifi-rpg/assets/light/trees.webp')//1024,'KB');json.dump(J,open('/tmp/imp/atlas.json','w'),separators=(',',':'));print(open('/tmp/imp/atlas.json').read())

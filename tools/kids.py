# One girl and one boy from Meshy, and the same two in other clothes, with other hair and skin. Needs /tmp/kt from tools/kids_map.py
import numpy as np,colorsys;from PIL import Image,ImageFilter;from scipy import ndimage as nd
K='/tmp/kt/';O='/home/claude/scifi-rpg/assets/'
def hsv(a):
    m=a.max(-1);n=a.min(-1);d=m-n+1e-6;r,g,b=a[...,0],a[...,1],a[...,2]
    h=np.where(m==r,((g-b)/d)%6,np.where(m==g,(b-r)/d+2,(r-g)/d+4))*60;return h,d/(m+1e-6),m
def soft(m,r=1.0):m=nd.binary_closing(m,iterations=3)|m;m=nd.binary_dilation(m,iterations=2);return np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)),float)/255
def paint(a,m,to,g=1.0,keep=0,whole=False):
    m=m[...,None];l=(a*[.3,.55,.15]).sum(-1);k=(m[...,0]>.6)&(l>.03);mean=np.median(l[k]);q=np.clip(l/mean,0,2.4)**g;t=np.array([int(to[i:i+2],16) for i in(0,2,4)])/255
    c=np.clip(q[...,None]*t,0,1);c=c*(1-keep)+a*keep
    if whole:return c
    return a*(1-m)+c*m
def load(n):
    a=np.asarray(Image.open(K+n+'.png'),float)/255;z=np.load(K+n+'.npz');N=list(z['names']);bl=np.asarray(Image.open(K+n+'.png').filter(ImageFilter.GaussianBlur(1.6)),float)/255
    # a little way past the edge of each piece still belongs to it
    ix=nd.distance_transform_edt(z['y']<0,return_distances=False,return_indices=True);z={k:z[k] if k=='names' else z[k][ix[0],ix[1]] for k in z.files};j=z['j'];is_=lambda *p:np.isin(j,[i for i,x in enumerate(N) if any(x.startswith(q) for q in p)]);return a,bl,z['x'],z['y'],z['z'],is_
def girl():
    a,bl,x,y,z,on=load('girl');h,s,v=hsv(bl);head=on('Head','neck')|(y>.93);shoe=(y>=0)&(y<.238);R={}
    R['top']=(h>28)&(h<80)&(s>.10)&(v>.14)&~shoe&(y>.42)&~(head&(y>1.05));R['low']=(h>190)&(h<240)&(s>.14)&~shoe
    face=(y>1.0)&(z>.045)&(abs(x)<.075);R['hair']=(v<.42)&(v>.03)&(y>.80)&~((h>190)&(h<240)&(s>.25))&~(face&(y<1.215))&~((h>36)&(h<58)&(s>.5)&(v>.3));R['brow']=(v<.42)&(v>.03)&face&(y>1.135)&(y<1.215)
    R['skin']=((h<36)|(h>345))&(s>.18)&(s<.78)&(v>.40)&(on('Head','neck','LeftHand','RightHand','LeftFore','RightFore')|(y>.95))&~R['hair'];return a,{k:soft(m) for k,m in R.items()}
def boy():
    a,bl,x,y,z,on=load('boy');h,s,v=hsv(bl);shoe=(y>=0)&(y<.13);R={};head=on('Head');bodyup=on('Spine','LeftArm','RightArm','LeftFore','RightFore','LeftSh','RightSh','Hips')&(y>.5)
    R['top']=(h>47)&(h<140)&(s>.12)&~shoe&(y>.5)&~(head&(y>1.12));R['low']=(h<47)&(v<.52)&(y>.13)&(y<.74)&on('Hips','LeftUp','RightUp','LeftLeg','RightLeg','LeftFoot','RightFoot')
    face=(z>.03)&(y>1.0)&(y<1.215)&(abs(x)<.075);skin=((h<26.5)|(h>340))&(v>.55)&(s<.62)&(on('Head','neck','LeftHand','RightHand','LeftFore','RightFore')|(y>1.0));R['hair']=(y>1.03)&head&~skin&(h<60)&(s>.2)&(v<.88)&~(face&(y<1.13)&(z>.05))&~(face&(h<27)&(v>.5));R['skin']=skin&~R['hair'];return a,{k:soft(m) for k,m in R.items()}
def dark(a,m,f):m=m[...,None];return a*(1-m)+np.clip(a**1.12*np.array(f),0,1)*m
def save(a,n):Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(O+n+'.webp',quality=82,method=6)
def only(R,order):# nothing belongs to two of them
    left=1.0
    for k in order:
        if k in R:R[k]=R[k]*left;left=left*(1-R[k])
    return R
def mix(a,R,**to):# every new color starts from the old picture, never from another new color
    out=a.copy()
    for k,v in to.items():m=R[k][...,None];one=np.ones_like(R[k]);w=dark(a,one,v) if isinstance(v[0],float) else paint(a,R[k],*v,whole=True);out=out*(1-m)+w*m
    return out
a,R=girl();R=only(R,('brow','hair','top','skin','low'))
save(mix(a,R,top=('4f7a50',.9),low=('8a4e36',),hair=('6e361f',.7),brow=('5a3122',.6)),'p-girl.2')
save(mix(a,R,top=('b34a3a',.9),low=('a08a5c',),skin=(.66,.575,.52)),'p-girl.3')
a,R=boy();R=only(R,('hair','skin','top','low'))
save(mix(a,R,top=('8a4a34',.95),low=('3a465c',),hair=('2a2220',.8),skin=(.62,.535,.48)),'p-boy.2')
save(mix(a,R,top=('2e4a6c',.95),low=('66645e',),hair=('8c4a26',.9)),'p-boy.3')
# Batch forty, in the meadow on Secunda, all have Neve's hair
a,R=girl();R=only(R,('brow','hair','top','skin','low'));save(mix(a,R,top=('d8d2c0',.9),low=('4a6a7a',),hair=('7a2f1c',.7),brow=('5a3122',.6)),'p-girl.4')
a,R=boy();R=only(R,('hair','skin','top','low'));save(mix(a,R,top=('8a7a3c',.95),low=('45504a',),hair=('7a2f1c',.9)),'p-boy.4')

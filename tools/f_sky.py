import OpenEXR,numpy as np,cv2
U='/mnt/user-data/uploads/';D='/home/claude/scifi-rpg/assets/light/';from PIL import Image
prev=[]
for f,n,sky in(('kloofendal_misty_morning_4k.exr','misty',1),('kloofendal_overcast_4k.exr','gray',0),('ea1fda44-kloofendal_38d_partly_cloudy_4k.exr','fair',0),('5381e380-kloofendal_48d_partly_cloudy_4k.exr','fine',1)):
    c=OpenEXR.File(U+f).channels();k=list(c);a=np.nan_to_num(np.asarray(c[k[0]].pixels,np.float32)[...,:3],posinf=6e4);a=np.maximum(a,0)
    m=float(np.exp(np.log(a.mean(-1)+1e-4).mean()));s=cv2.resize(a,(256,128),interpolation=cv2.INTER_AREA);s=np.minimum(s,60)
    mx=np.maximum(s.max(-1),1e-6);e=np.ceil(np.log2(mx));col=s/np.exp2(e)[...,None]*255;out=np.zeros((256,256,3),np.uint8);out[:128]=np.clip(col,0,255);out[128:]=np.clip(e+128,0,255)[...,None]
    prev.append((f,a.shape,round(m,3)))
    t=lambda x:np.clip((x/(1+x*.55))**(1/2.2)*1.0*255,0,255).astype(np.uint8)
    if n in('gray','fine'):Image.fromarray(out).save(D+n+'.webp',lossless=True)
    if n in('gray','fine'):
        top=cv2.resize(a,(2048,1024),interpolation=cv2.INTER_AREA)[:560];g=t(top*(.75 if n=='fine' else .9));Image.fromarray(g).save(D+f'sky-{n}.webp',quality=72)
        import os;print(n,os.path.getsize(D+f'sky-{n}.webp')//1024,'KB',os.path.getsize(D+n+'.webp')//1024)
    cv2.imwrite(f'/tmp/sky_{n}.jpg',cv2.resize(t(cv2.resize(a,(2048,1024),interpolation=cv2.INTER_AREA)),(960,480))[...,::-1])
print(prev);cv2.imwrite('/tmp/a.jpg',np.vstack([np.hstack([cv2.imread(f'/tmp/sky_{n}.jpg') for n in p]) for p in(('misty','gray'),('fair','fine'))]))

import os,cv2,numpy as np,OpenEXR
D='/home/claude/scifi-rpg/assets/light/'
def exr(p):
    c=OpenEXR.File(p).channels();k=list(c);print(p[-28:],k);a=c[k[0]].pixels if len(k)==1 else np.stack([c[x].pixels for x in('R','G','B')],-1) if 'R' in c else c[k[0]].pixels
    return np.asarray(a,np.float32)
for n,k in (('dirt_floor','dirt'),('coast_sand_01','shore')):
    T=n+'/textures/'+n;S=768
    c=cv2.resize(cv2.imread(T+'_diff_4k.jpg'),(S,S),interpolation=cv2.INTER_AREA);cv2.imwrite(D+f'f-{k}-c.webp',c,[cv2.IMWRITE_WEBP_QUALITY,70])
    e=exr(T+'_nor_gl_4k.exr');e=e[...,:3] if e.ndim==3 else np.stack([e]*3,-1);e=cv2.resize(e,(512,512),interpolation=cv2.INTER_AREA);print(e.min((0,1)),e.max((0,1)),e.mean((0,1)))
    cv2.imwrite(D+f'f-{k}-n.webp',np.clip(e[...,::-1]*255,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,68])
    p=T+'_rough_4k'
    if os.path.exists(p+'.jpg'):r=cv2.imread(p+'.jpg',0)
    else:r=exr(p+'.exr');r=r if r.ndim==2 else r[...,0]
    r=cv2.resize(r,(256,256),interpolation=cv2.INTER_AREA);r=r if r.dtype==np.uint8 else np.clip(r*255,0,255).astype(np.uint8);cv2.imwrite(D+f'f-{k}-r.webp',r,[cv2.IMWRITE_WEBP_QUALITY,60]);print(k,[os.path.getsize(D+f'f-{k}-{q}.webp')//1024 for q in 'cnr'])

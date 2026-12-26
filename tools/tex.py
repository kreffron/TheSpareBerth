import os;os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import cv2,numpy as np,glob,OpenEXR
A='/home/claude/assets/';L=A+'likes/sci-fi-like Asset/PropTextures/';M=A+'mines/LoafbrrAssets/MineAndCavesSet/Textures/'
def small(p,f=cv2.IMREAD_COLOR):
    if p.endswith('.exr'):
        ch=OpenEXR.File(p).channels();a=next(iter(ch.values())).pixels if len(ch)==1 else np.dstack([ch[c].pixels for c in 'BGR'])
        a=np.asarray(a,'float32')[...,:3];i=a[...,::-1] if len(ch)==1 else a
    else:i=cv2.imread(p,f)
    assert i is not None,p
    return cv2.resize(i,(512,512),interpolation=cv2.INTER_AREA)
P={'Barrel_mat':'Barrel','Box_mat':'Box','Chest_MAT':'Chest','Locker_mat':'Locker','Chair_mat':'Chair','Table_1_mat':'Table_1','Table_2_mat':'Table_2','Couch_mat':'Couch','ToolBox_mat':'ToolBox','Tray_mat':'Tray','DIsplayCase_1_mat':'DIsplayCase_1'}
for m,d in P.items():
    cv2.imwrite(f'/tmp/tex/{m}_c.png',small(L+f'{d}/Base Color_{d}.png'));cv2.imwrite(f'/tmp/tex/{m}_n.png',small(L+f'{d}/NORMAL_{d}.png'))
    e=small(L+f'{d}/MRAO_{d}.exr',cv2.IMREAD_UNCHANGED)[...,:3];b,g,r=e[...,0],e[...,1],e[...,2] # file order: metal, rough, AO in r,g,b
    if r.max()>1.5:print('range',m,r.max())
    cv2.imwrite(f'/tmp/tex/{m}_o.png',(np.dstack([r,g,b]).clip(0,1)*255).astype('uint8')) # glTF: AO=r rough=g metal=b (BGR order here)
for m,(d,n) in {'Mine_Carts':('MineCarts','Mine_Carts'),'MinesTrim':('MineTrim','MineTrim'),'Mines_Ground':('MinesGround','Mines_Ground'),'Mines_Walls':('MineWalls','Mine_Walls')}.items():
    cv2.imwrite(f'/tmp/tex/{m}_c.png',small(M+f'{d}/{n}_1k_Diffuse.png'));cv2.imwrite(f'/tmp/tex/{m}_n.png',small(M+f'{d}/{n}_1k_Normal.png'))
    o=small(glob.glob(M+f'{d}/{n}_1k_AR*.png')[0]);
    if 'Ground' in m:o[...,0]=0
    cv2.imwrite(f'/tmp/tex/{m}_o.png',o)

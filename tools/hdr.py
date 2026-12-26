# Read 4K .exr skies, keep a small .npy of each and draw a contact sheet
import os;os.environ['OPENCV_IO_ENABLE_OPENEXR']='1'
import OpenEXR,cv2,glob,re,numpy as np
def rd(f):
    c=OpenEXR.File(f,separate_channels=True).channels();return np.stack([c[k].pixels.astype(np.float32) for k in 'BGR'],-1)
O='/home/claude/assets/hdri/';out=[]
for f in sorted(glob.glob('/mnt/user-data/uploads/*_4k.exr'),key=lambda f:re.sub(r'^[0-9a-f]{8}-','',os.path.basename(f))):
    n=re.sub(r'^[0-9a-f]{8}-','',os.path.basename(f)).replace('_4k.exr','');im=rd(f)
    if im is None: print('unreadable',n);continue
    im=im[...,:3].astype(np.float32);np.nan_to_num(im,copy=False);k=cv2.resize(im,(2048,1024),interpolation=cv2.INTER_AREA);np.save(O+n+'.npy',k.astype(np.float16))
    L=k@np.array([.07,.72,.21],np.float32);w=np.sin((np.arange(1024)+.5)/1024*np.pi)[:,None];avg=(L*w).sum()/(w.sum()*2048);c=[(k[...,i]*w).sum()/(w.sum()*2048) for i in(2,1,0)]
    print(f'{n:32s} avg {avg:.3f} max {L.max():.0f} rgb {c[0]/avg:.2f} {c[1]/avg:.2f} {c[2]/avg:.2f}')
    x=k*(.5/max(avg,1e-4));x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);v=(np.clip(x,0,1)**(1/2.2)*255).astype(np.uint8);v=cv2.resize(v,(640,320),interpolation=cv2.INTER_AREA);cv2.putText(v,n,(8,22),0,.6,(0,0,0),4);cv2.putText(v,n,(8,22),0,.6,(255,255,255),1);out.append(v)
while len(out)%3:out.append(np.zeros_like(out[0]))
cv2.imwrite('/home/claude/proto/shots/hdr.png',np.vstack([np.hstack(out[i:i+3])for i in range(0,len(out),3)]))

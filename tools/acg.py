import zipfile,glob,re,os,io,sys
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
O='/home/claude/assets/acg/';os.makedirs(O,exist_ok=True);S=[]
for f in sorted(glob.glob('/mnt/user-data/uploads/*_4K-PNG.zip')):
    n=re.sub(r'^[0-9a-f]{8}-','',os.path.basename(f))[:-11];z=zipfile.ZipFile(f);d=O+n;os.makedirs(d,exist_ok=True);got=[]
    for m in z.namelist():
        k=re.search(r'_(Color|NormalGL|Roughness|Metalness|Opacity|AmbientOcclusion)\.png$',m)
        if k and not os.path.exists(f'{d}/{k[1]}.png'):
            im=Image.open(io.BytesIO(z.read(m)));im=(Image.fromarray((np.asarray(im)/257).astype(np.uint8)) if im.mode.startswith('I') else im.convert('RGB'));im.resize((1024,1024),Image.LANCZOS).save(f'{d}/{k[1]}.png')
        if k: got.append(k[1])
    c=np.asarray(Image.open(d+'/Color.png').convert('RGB'));r=np.asarray(Image.open(d+'/Roughness.png').convert('L')) if os.path.exists(d+'/Roughness.png') else np.zeros((4,4));print(n,sorted(got),'rgb',c.mean((0,1)).round(),'rough',round(r.mean()/255,2),'±',round(r.std()/255,2));S.append(n)
W=Image.new('RGB',(1500,((len(S)+4)//5)*300))
for i,n in enumerate(S):
    a=Image.open(O+n+'/Color.png').convert('RGB').resize((300,300));W.paste(a.crop((0,0,300,300)),(i%5*300,i//5*300));r=Image.open(O+n+'/Roughness.png').convert('RGB').resize((110,110));W.paste(r,(i%5*300+190,i//5*300+190));ImageDraw.Draw(W).text((i%5*300+6,i//5*300+4),n,fill=(255,255,0))
W.save('/home/claude/proto/shots/acg.png')

import zipfile,re,os,io
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
O='/home/claude/assets/acg/';S=[]
for n in ['Snow013_4K-JPG__1_','Ice003_4K-JPG','Ice002_4K-JPG','Ice004_4K-JPG','Ice001_4K-JPG','PaintedPlaster006_4K-JPG','PaintedPlaster010_4K-JPG','Plaster003_4K-JPG','PaintedPlaster016_4K-JPG','Plaster001_4K-JPG']:
    z=zipfile.ZipFile('/mnt/user-data/uploads/'+n+'.zip');s=n.split('_')[0];d=O+s;os.makedirs(d,exist_ok=True)
    for m in z.namelist():
        k=re.search(r'_(Color|NormalGL|Roughness)\.(png|jpg)$',m)
        if k and not os.path.exists(f'{d}/{k[1]}.png'):
            im=Image.open(io.BytesIO(z.read(m)));im=(Image.fromarray((np.asarray(im)/257).astype(np.uint8)) if im.mode.startswith('I') else im.convert('RGB'));im.resize((1024,1024),Image.LANCZOS).save(f'{d}/{k[1]}.png')
    c=np.asarray(Image.open(d+'/Color.png').convert('RGB'));print(s,c.mean((0,1)).round());S.append(s)
W=Image.new('RGB',(2000,750))
for i,s in enumerate(S):
    W.paste(Image.open(O+s+'/Color.png').convert('RGB').resize((250,250)),(i%5*250,i//5*250));ImageDraw.Draw(W).text((i%5*250+6,i//5*250+4),s,fill=(255,0,0))
W.crop((0,0,1250,500)).save('/tmp/a.jpg',quality=85)

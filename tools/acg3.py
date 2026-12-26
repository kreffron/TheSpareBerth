import zipfile,re,os,io
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
O='/home/claude/assets/acg/';S=[]
for n in ['Snow015_2K-PNG','Onyx015_4K-JPG','Marble021_4K-JPG','WoodFloor035_4K-PNG','WoodFloor057_4K-JPG','WoodFloor041_4K-PNG','Planks037A_4K-JPG','PavingStones041_4K-JPG','PavingStones151_4K-JPG','PavingStones150_4K-JPG','Bricks085_4K-JPG','Bricks101_4K-JPG','Bricks073C_4K-JPG','Bricks073B_4K-JPG','RoofingTiles014A_4K-JPG_1']:
    z=zipfile.ZipFile('/mnt/user-data/uploads/'+n+'.zip');s=n.split('_')[0];d=O+s;os.makedirs(d,exist_ok=True)
    for m in z.namelist():
        k=re.search(r'_(Color|NormalGL|Roughness)\.(png|jpg)$',m)
        if k and not os.path.exists(f'{d}/{k[1]}.png'):
            im=Image.open(io.BytesIO(z.read(m)));im=(Image.fromarray((np.asarray(im)/257).astype(np.uint8)) if im.mode.startswith('I') else im.convert('RGB'));im.resize((1024,1024),Image.LANCZOS).save(f'{d}/{k[1]}.png')
    c=np.asarray(Image.open(d+'/Color.png').convert('RGB'));print(s,c.mean((0,1)).round());S.append(s)
W=Image.new('RGB',(2000,750))
for i,s in enumerate(S):
    W.paste(Image.open(O+s+'/Color.png').convert('RGB').resize((250,250)),(i%8*250,i//8*250));ImageDraw.Draw(W).text((i%8*250+6,i//8*250+4),s,fill=(255,0,0))
W.crop((0,0,2000,500)).save('/tmp/a.jpg',quality=85)

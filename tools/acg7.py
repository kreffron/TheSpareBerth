# Floors for rooms people live and work in: tiles and carpets from ambientCG (CC0), cut down for the game. python3 tools/acg7.py <uploads> <out>
import zipfile,re,io,sys,glob,numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
U,O=sys.argv[1:3]
for n,k in {'Tiles023':'green','Tiles067':'hexb','Tiles065':'hext','Tiles096':'cut','Carpet005':'teal','Carpet012':'navy','Carpet016':'beige'}.items():
    z=zipfile.ZipFile(sorted(glob.glob(f'{U}/{n}_4K-*.zip'))[0])
    for m in z.namelist():
        q=re.search(r'_(Color|NormalGL|Roughness)\.(png|jpg)$',m)
        if not q:continue
        im=Image.open(io.BytesIO(z.read(m)))
        im=Image.fromarray((np.asarray(im)//257).astype('uint8')).convert('RGB') if im.mode.startswith('I') else im.convert('RGB')
        s,t,ql={'Color':(512,'c',78),'NormalGL':(512,'n',74),'Roughness':(256,'r',70)}[q[1]]
        im.resize((s,s),Image.LANCZOS).save(f'{O}/f-{k}-{t}.webp',quality=ql,method=6)

# Floors from ambientCG: colour, relief, and shine (roughness), small enough for a phone
from PIL import Image
import os
A='/home/claude/assets/acg/';O='/home/claude/scifi-rpg/assets/light/';t=0
for n,k in {'dia5':'DiamondPlate005D','dia6':'DiamondPlate006B','dia8':'DiamondPlate008C','dia9':'DiamondPlate009','plat1':'MetalPlates001','plat5':'MetalPlates005','plat9':'MetalPlates009','walk':'MetalWalkway010','conc':'Concrete042B','rock':'Rock029','soil':'Ground053','sand':'Ground089'}.items():
    for a,b,s,q in(('Color','c',512,78),('NormalGL','n',512,72),('Roughness','r',256,70)):
        f=f'{O}f-{n}-{b}.webp';Image.open(f'{A}{k}/{a}.png').convert('RGB').resize((s,s),Image.LANCZOS).save(f,quality=q,method=6);t+=os.path.getsize(f)
print(t//1024,'KB')

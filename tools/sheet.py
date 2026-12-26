import sys,glob
from PIL import Image
t,o,*ns=sys.argv[1:];fs=sorted(glob.glob(f't_*.png')) if 0 else [glob.glob(f'{t}_{n}_*.png')[0] for n in ns]
w,h=Image.open(fs[0]).size;W=640;H=W*h//w;c=3 if w>h else 6
if h>w:W=330;H=W*h//w
s=Image.new('RGB',(W*c,H*-(-len(fs)//c)))
for i,f in enumerate(fs):s.paste(Image.open(f).convert('RGB').resize((W,H)),(i%c*W,i//c*H))
s.save(o)

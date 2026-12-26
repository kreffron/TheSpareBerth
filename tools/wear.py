# One tiling picture of rust: colour, and in the alpha how early each spot gives way.
import numpy as np
from PIL import Image,ImageFilter
A='/home/claude/assets/acg/'
def g(n,k='Color'): return np.asarray(Image.open(A+n+'/'+k+'.png').convert('RGB'),np.float32)/255
c=g('Metal053C');d=g('Metal041B');e=g('Metal056C')
rust=lambda c:np.clip((c[...,0]-c[...,2]-.06)/.42,0,1)
a=rust(c);b=rust(d);big=np.asarray(Image.fromarray((b*255).astype(np.uint8)).filter(ImageFilter.BoxBlur(1)),np.float32)/255
al=np.clip(a*.62+big*.45+rust(e)*.18,0,1)
w=(a[...,None]*1.2+.02);w2=(b[...,None]+.02);col=(c*w+d*w2)/(w+w2);col=np.where((al<.15)[...,None],np.array([.34,.19,.11]),col)
im=Image.fromarray((np.dstack([col,al])*255).clip(0,255).astype(np.uint8),'RGBA').resize((768,768),Image.LANCZOS);im.save('/home/claude/scifi-rpg/assets/light/wear.webp',quality=82,alpha_quality=80,method=6,exact=True)
import os;print(os.path.getsize('/home/claude/scifi-rpg/assets/light/wear.webp')//1024,'KB','median',np.median(al))

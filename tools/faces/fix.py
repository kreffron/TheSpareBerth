# The two that nobody’s face finder has ever met, measured by eye. Pixels in img/, which is 768 across
import json,numpy as np;from PIL import Image
O=json.load(open('faces.json'));H=json.load(open('heads.json'))
Q={'p-orun-m':dict(e=[(295,331,24,17,17),(508,332,23,17,17)],m=((288,466),(520,464),(404,454)),lips=(440,485),chin=570,b=[(265,300),(300,272),(350,285),(455,285),(505,272),(545,300)],fw=330),
'p-moru':dict(e=[(265,297,23,12,12),(500,297,23,12,12)],m=((262,428),(506,424),(384,432)),lips=(415,450),chin=565,b=[(225,240),(270,222),(330,225),(440,225),(500,222),(545,240)],fw=360)}
for f,q in Q.items():
    h=H[f];c,s=h['c'],h['s'];k=2*s/768;U=lambda x,y:[c[0]+(x/768*2-1)*s,c[1]-(y/768*2-1)*s];D=np.asarray(Image.open(f'depth/{f}.png').convert('RGB'),float);Z=lambda x,y:((D[int(y),int(x),0]+D[int(y),int(x),1]/255)/255-.5)*2;fl=np.asarray(Image.open(f'flat/{f}.png').convert('RGB'),float)/255
    e=[U(x,y)+[w*k,u*k,l*k,0,Z(x,y)]+np.median([fl[y+l+8,x+t] for t in(-8,0,8)],0).tolist()+U(x,y) for x,y,w,u,l in q['e']];A,B,M=q['m']
    O[f]=dict(e=e,m=U(*A)+U(*B)+U(*M)+[U(0,q['lips'][0])[1],U(0,q['lips'][1])[1],Z(*M)],chin=U(M[0],q['chin']),b=[U(*p) for p in q['b']],w=q['fw']*k)
    O[f]={a:np.round(np.array(v),4).tolist() for a,v in O[f].items()}
json.dump(O,open('faces.json','w'),separators=(',',':'))

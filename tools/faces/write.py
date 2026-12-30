# Turns marks.json (find.py) into lines of assets/faces.json: python3 write.py folder name…   run where marks.json, heads.json, flat/ and depth/ are
import json,sys,math,numpy as np;from PIL import Image
D,*N=sys.argv[1:];M=json.load(open(D+'/marks.json'));H=json.load(open(D+'/heads.json'));out={}
for f in N:
    h=H[f];c,s=h['c'],h['s'];k=2*s/768;U=lambda x,y:[c[0]+(x/768*2-1)*s,c[1]-(y/768*2-1)*s]
    dp=np.asarray(Image.open(f'{D}/depth/{f}.png').convert('RGB'),float);Z=lambda x,y:((dp[int(y),int(x),0]+dp[int(y),int(x),1]/255)/255-.5)*2;fl=np.asarray(Image.open(f'{D}/flat/{f}.png').convert('RGB'),float)/255
    P=np.array(M[f]['P'])[:,:2];e=[]
    for n in'RL':
        E=np.array(M[f]['eye'][n]['eye']);a,b=sorted([E[0],E[8]],key=lambda q:q[0]);x,y=(a+b)/2;w=np.hypot(*(b-a))/2;up=y-E[:,1].min();lo=E[:,1].max()-y;ir=np.array(M[f]['eye'][n]['iris'])[0]
        e.append(U(x,y)+[w*k,up*k,lo*k,-math.atan2(b[1]-a[1],b[0]-a[0]),Z(x,y)]+np.median([fl[int(y+lo+8),int(x+t)] for t in(-8,0,8)],0).tolist()+U(*ir))
    m=(P[13]+P[14])/2;o=dict(e=e,m=U(*P[61])+U(*P[291])+U(*m)+[U(0,P[0][1])[1],U(0,P[17][1])[1],Z(*m)],chin=U(*P[152]),b=[U(*P[i]) for i in(70,105,107,336,334,300)],w=float(np.hypot(*(P[234]-P[454])))*k*1.06)
    out[f]={a:np.round(np.array(v),4).tolist() for a,v in o.items()}
print(json.dumps(out))

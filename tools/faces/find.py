import json,os,numpy as np;from PIL import Image,ImageDraw;from ai_edge_litert.interpreter import Interpreter
def net(f):
    I=Interpreter(f);I.allocate_tensors();return I,I.get_input_details()[0],I.get_output_details()
H=json.load(open('heads.json'));I,ii,io=net('face_landmark.tflite');D,di,do=net('face_detection_short_range.tflite');R,ri,ro=net('iris_landmark.tflite')
print([(o['name'],o['shape'].tolist()) for o in do])
A=[]
for st,n in((8,2),(16,6)):
    g=128//st
    for y in range(g):
        for x in range(g):A+=[((x+.5)/g,(y+.5)/g)]*n
A=np.array(A)
BG=(138,143,148)
def crop(im,cx,cy,s,n):return np.asarray(im.transform((n,n),Image.EXTENT,(cx-s/2,cy-s/2,cx+s/2,cy+s/2),Image.BICUBIC,fillcolor=BG),np.float32)
def detect(im):
    best=None
    for s in(1100,900,768,620,500,400):
        for ox,oy in((384,384),(384,470),(384,560),(300,470),(300,400)) if s<768 else((384,384),(384,460)):
            a=crop(im,ox,oy,s,128)[None]/127.5-1;D.set_tensor(di['index'],a);D.invoke();T={o['shape'][-1]:D.get_tensor(o['index'])[0] for o in do};b=T[16];c=T[1][:,0];k=int(c.argmax());sc=1/(1+np.exp(-c[k]))
            if best is None or sc>best[0]:
                q=b[k].reshape(-1,2)/128;q[0]+=A[k];q[2:]+=A[k];w=q[1][0]*s;P=q[2:]*s+[ox-s/2,oy-s/2];cc=q[0]*s+[ox-s/2,oy-s/2];best=(float(sc),cc,w,P)
    return best
def face(im,cx,cy,s,ang=0):
    a=crop(im,cx,cy,s,192)[None]/255;I.set_tensor(ii['index'],a);I.invoke();L=[I.get_tensor(o['index']) for o in io];P=[x for x in L if x.size==1404][0].reshape(468,3).copy();sc=[float(x.ravel()[0]) for x in L if x.size==1][0]
    P[:,:2]=P[:,:2]/192*s+[cx-s/2,cy-s/2];return P,sc
def iris(im,cx,cy,s,flip):
    a=crop(im,cx,cy,s,64)/255
    if flip:a=a[:,::-1]
    R.set_tensor(ri['index'],a[None].copy());R.invoke();e=[R.get_tensor(o['index']) for o in ro if o['shape'][-1]==213][0].reshape(71,3)[:,:2]/64;r=[R.get_tensor(o['index']) for o in ro if o['shape'][-1]==15][0].reshape(5,3)[:,:2]/64
    for q in(e,r):
        if flip:q[:,0]=1-q[:,0]
        q*=s;q+=[cx-s/2,cy-s/2]
    return e,r
out={}
for f in sorted(H):
    im=Image.open(f'img/{f}.png').convert('RGB');d=detect(im);sc,cc,w,K=d;acc=[]
    c=(K[0]+K[1])/2*.35+K[3]*.35+K[2]*.3;s=w*1.5
    for k in(1.35,1.5,1.65,1.8):
        cx,cy=cc[0],cc[1]-w*.06
        for _ in range(2):
            P,q=face(im,cx,cy,w*k);
        acc.append((P,q))
    P=np.median([a[0] for a in acc],0);ex=P[[33,133,362,263],:2];
    E={}
    for n,(a,b),fl in(('R',(33,133),False),('L',(362,263),True)):
        m=(P[a,:2]+P[b,:2])/2;S=np.linalg.norm(P[a,:2]-P[b,:2])*2.3;e,r=iris(im,m[0],m[1],S,fl);E[n]=dict(eye=e[:16].tolist(),iris=r.tolist())
    err=np.linalg.norm(P[[468-1]] if False else ((P[33,:2]+P[133,:2])/2-K[0]))/w+np.linalg.norm((P[13,:2]+P[14,:2])/2-K[3])/w
    out[f]=dict(P=P.tolist(),det=sc,err=float(err),eye=E,K=K.tolist(),w=float(w))
json.dump(out,open('marks.json','w'))
print('poor',[(f,round(v['det'],2),round(v['err'],2)) for f,v in out.items() if v['det']<.6 or v['err']>.16])
B=[70,63,105,66,107,336,296,334,293,300];M=[61,40,37,0,267,270,291,321,314,17,84,91,78,13,308,14]
F=sorted(out);C=9;Z=210
for part in(0,1):
    G=F[part*50:part*50+50] if part==0 else F[50:];S=Image.new('RGB',(C*Z,Z*((len(G)+C-1)//C)))
    for i,f in enumerate(G):
        o=out[f];P=np.array(o['P']);im=Image.open(f'img/{f}.png').convert('RGB');lo=P[:,:2].min(0);hi=P[:,:2].max(0);c=(lo+hi)/2;s=max(hi-lo)*1.15;m=im.transform((Z,Z),Image.EXTENT,(c[0]-s/2,c[1]-s/2,c[0]+s/2,c[1]+s/2),Image.BICUBIC);dr=ImageDraw.Draw(m);t=lambda q:((q[0]-c[0]+s/2)/s*Z,(q[1]-c[1]+s/2)/s*Z)
        for k in B:x,y=t(P[k]);dr.point((x,y),(255,0,255));dr.ellipse((x-1,y-1,x+1,y+1),fill=(255,0,255))
        for k in M:x,y=t(P[k]);dr.ellipse((x-1,y-1,x+1,y+1),fill=(0,255,0))
        for n in'RL':
            for q in o['eye'][n]['eye']:x,y=t(q);dr.ellipse((x-1,y-1,x+1,y+1),fill=(255,255,0))
        dr.text((3,Z-12),f"{f[2:]} {o['det']:.2f} {o['err']:.2f}",fill=(255,255,255));S.paste(m,(i%C*Z,i//C*Z))
    S.save(f'm{part+1}.png')

# The medic from Meshy came with red crosses, which belong to the Red Cross. Hers are green: python3 green.py in.glb out.glb
import json,struct,sys,io,numpy as np;from PIL import Image,ImageDraw,ImageFilter
b=open(sys.argv[1],'rb').read();k=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+k]);B=bytearray(b[28+k:])
v=j['bufferViews'][j['images'][j['textures'][j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['bufferView']];o=v.get('byteOffset',0)
a=np.asarray(Image.open(io.BytesIO(bytes(B[o:o+v['byteLength']]))).convert('RGB'),float)/255;m=a.max(-1);n=a.min(-1);d=m-n+1e-6;r,g,c=a[...,0],a[...,1],a[...,2]
h=np.where(m==r,((g-c)/d)%6,3)*60;s=d/(m+1e-6);w=np.clip((s-.52)/.12,0,1)*((h<16)|(h>340))*(m>.12)
def acc(i):
    q=j['accessors'][i];u=j['bufferViews'][q['bufferView']];e=u.get('byteOffset',0)+q.get('byteOffset',0);T,c={5126:('<f4',4),5125:('<u4',4),5123:('<u2',2)}[q['componentType']];l={'SCALAR':1,'VEC2':2,'VEC3':3}[q['type']];return np.frombuffer(bytes(B[e:e+q['count']*l*c]),T).reshape(-1,l)
p=j['meshes'][0]['primitives'][0];P=acc(p['attributes']['POSITION']);U=acc(p['attributes']['TEXCOORD_0']);I=acc(p['indices']).reshape(-1,3);H=Image.new('L',(a.shape[1],a.shape[0]),0);D_=ImageDraw.Draw(H);top=P[:,1].max()
for q in I:
    if P[q,1].mean()>top*.855 and abs(P[q,0]).mean()<.12 and P[q,2].mean()>-.12:D_.polygon([(float(U[i,0])*a.shape[1],float(U[i,1])*a.shape[0]) for i in q],fill=1,outline=1)
# the washed-out reds too, but not on her face
w=np.maximum(w,np.clip((s-.16)/.1,0,1)*((h<9)|(h>338))*(m>.3)*(np.asarray(H.filter(ImageFilter.MaxFilter(25)))==0))
t=np.stack([n+d*.10,n+d*.62,n+d*.42],-1);q=a*(1-w[...,None])+t*w[...,None];out=io.BytesIO();Image.fromarray((q.clip(0,1)*255).astype('uint8')).save(out,'PNG',compress_level=1);D=out.getvalue();print(round(float(w.mean()),4))
while len(B)%4:B.append(0)
v['byteOffset']=len(B);v['byteLength']=len(D);B+=D
while len(B)%4:B.append(0)
j['buffers'][0]['byteLength']=len(B);J=json.dumps(j).encode();J+=b' '*(-len(J)%4);open(sys.argv[2],'wb').write(struct.pack('<4sII',b'glTF',2,28+len(J)+len(B))+struct.pack('<I4s',len(J),b'JSON')+J+struct.pack('<I4s',len(B),b'BIN\0')+bytes(B))

# Lights up Kevin's model of the black ship: python3 anchorglow.py in.glb out.glb. Finds the domes, the landing pad, the windows, the red lamps and the engines by where
# they are on the ship, paints them on a second picture that glows, and gives the two end domes back their colours (teal on the left, green on the right)
import sys,json,struct,io
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
Image.MAX_IMAGE_PIXELS=None
K,DY,DZ=15.35,.3,3.35
b=open(sys.argv[1],'rb').read();n=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+n]);off=20+n+8;B=bytearray(b[off:off+struct.unpack('<I',b[20+n:24+n])[0]])
B0=bytes(B)
def acc(i):
    a=J['accessors'][i];v=J['bufferViews'][a['bufferView']];c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];t={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[a['componentType']]
    return np.frombuffer(B0,t,a['count']*c,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,c) if c>1 else np.frombuffer(B0,t,a['count'],v.get('byteOffset',0)+a.get('byteOffset',0))
p=J['meshes'][0]['primitives'][0];P=acc(p['attributes']['POSITION']).astype(float);U=acc(p['attributes']['TEXCOORD_0']).astype(float);I=(acc(p['indices']) if 'indices' in p else np.arange(len(P))).reshape(-1,3)
# the model's own space has the nose along -x; here it's along +z, in the same units as tools/anchorpack.mjs
X=np.stack([P[:,2]*K,P[:,1]*K+DY,-P[:,0]*K+DZ],1)
T=X[I];C=T.mean(1);N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
m=J['materials'][0];img=lambda t:J['images'][J['textures'][t['index']]['source']];bi=img(m['pbrMetallicRoughness']['baseColorTexture']);v=J['bufferViews'][bi['bufferView']]
base=Image.open(io.BytesIO(bytes(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))).convert('RGB');S=2048;W,H=base.size
x,y,z=C.T;dome=lambda s:((x-s*11.7)/2.1)**2+((y-.2)/2.6)**2+((z-.9)/3.2)**2<1
eng=[(0,.1,-11.3,1.15),(9.6,0,-8.1,1.1),(-9.6,0,-8.1,1.1),(6.4,-.05,-10.9,.8),(-6.4,-.05,-10.9,.8)]
R={'teal':dome(1),'green':dome(-1),'pad':(abs(x)<1.6)&(z>.7)&(z<5.6)&(y>1.45),'nose':(abs(x)<.95)&(z>5.4)&(z<11.4)&(y>.8),'side':(abs(x)<2.6)&(z>-5)&(z<5.6)&(y>.6)&(y<1.9)}
E=np.zeros(len(C),bool)
for a,c,d,r in eng:E|=(np.hypot(x-a,y-c)<r*.86)&(abs(z-d)<1.9)&(N[:,2]<-.35)
R['jet']=E
def mask(sel,grow=3):
    i=Image.new('L',(S,S));d=ImageDraw.Draw(i)
    for t in U[I[sel]]:d.polygon([(float(q[0]%1.00001)*S,float(q[1]%1.00001)*S) for q in t],fill=255)
    return np.asarray(i.filter(ImageFilter.MaxFilter(grow)),float)/255
A=np.asarray(base.resize((S,S),Image.LANCZOS),float)/255;lum=A.max(2);sat=(A.max(2)-A.min(2))/(A.max(2)+1e-6);r,g,bl=A[...,0],A[...,1],A[...,2]
M={k:mask(s) for k,s in R.items()};out=np.zeros_like(A);paint=A.copy()
def lay(k,test,col,f=1):
    w=(M[k]*np.clip(test,0,1))[...,None];out[:]=np.maximum(out,w*np.array(col)*f*(.35+.65*lum[...,None]))
bright=np.clip((lum-.38)/.2,0,1)
# under the glow it's painted the same colour, and darker, or the two of them add up to white
def tint(k,test,col,f):
    global paint
    w=(M[k]*np.clip(test,0,1))[...,None];paint=paint*(1-w)+w*np.array(col)*f*(.3+.7*lum[...,None])
for k,c in(('teal',(.06,.62,.78)),('green',(.13,.72,.16))):lay(k,bright,c);tint(k,bright,c,.4)
warm=np.clip((r-bl-.05)/.12,0,1)*np.clip((lum-.5)/.15,0,1)
lay('pad',np.maximum(warm,bright*.5),(1,.5,.08));tint('pad',np.maximum(warm,bright*.5),(1,.55,.14),.45);lay('nose',bright,(1,.52,.12));tint('nose',bright,(1,.6,.2),.4);lay('side',warm,(1,.66,.28))
red=np.clip((r-np.maximum(g,bl)-.28)/.15,0,1);w=red[...,None];out=np.maximum(out,w*np.array((1,.14,.06)))
core=M['jet'][...,None];out=np.maximum(out,core*np.array((1,.36,.05))*(.55+.6*lum[...,None]));paint=paint*(1-core)+core*np.array((.12,.05,.02))
print({k:int(s.sum()) for k,s in R.items()},'lit %.2f%%'%(100*(out.max(2)>.1).mean()))
def put(im,q=90,fmt='JPEG'):
    f=io.BytesIO();im.save(f,fmt,quality=q);d=f.getvalue()
    while len(B)%4:B.append(0)
    J['bufferViews'].append({'buffer':0,'byteOffset':len(B),'byteLength':len(d)});B.extend(d);J['images'].append({'mimeType':'image/jpeg','bufferView':len(J['bufferViews'])-1});J['textures'].append({'source':len(J['images'])-1,**({'sampler':0} if J.get('samplers') else {})});return len(J['textures'])-1
m['emissiveTexture']={'index':put(Image.fromarray((out.clip(0,1)*255).astype('uint8')))};m['emissiveFactor']=[1,1,1];J['extensionsUsed']=sorted({*J.get('extensionsUsed',[]),'KHR_materials_emissive_strength'});m.setdefault('extensions',{})['KHR_materials_emissive_strength']={'emissiveStrength':1.5};m['name']='Hull'
# the repainted domes go back into the big picture at full size
d=Image.fromarray(((paint-A).clip(-1,1)*127+128).astype('uint8')).resize((W,H));F=np.asarray(base,float)+(np.asarray(d,float)-128)/127*255;nb=io.BytesIO();Image.fromarray(F.clip(0,255).astype('uint8')).save(nb,'JPEG',quality=93,subsampling=0);nb=nb.getvalue()
if len(nb)<=v['byteLength']:B[v.get('byteOffset',0):v.get('byteOffset',0)+len(nb)]=nb;v['byteLength']=len(nb)
else:
    while len(B)%4:B.append(0)
    v['byteOffset']=len(B);v['byteLength']=len(nb);B.extend(nb)
bi['mimeType']='image/jpeg'
while len(B)%4:B.append(0)
J['buffers'][0]['byteLength']=len(B);j=json.dumps(J,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
open(sys.argv[2],'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(B))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(B),b'BIN\0')+bytes(B))

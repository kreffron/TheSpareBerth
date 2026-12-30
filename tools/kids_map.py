import json,struct,sys,io,numpy as np;from PIL import Image,ImageDraw
for n in('girl','boy'):
    b=open(f'/home/claude/assets/meshy/{n}.glb','rb').read();k=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+k]);B=b[28+k:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];o=v.get('byteOffset',0)+a.get('byteOffset',0);dt={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
        assert not v.get('byteStride') or v['byteStride']==c*np.dtype(dt).itemsize
        return np.frombuffer(B[o:o+a['count']*c*np.dtype(dt).itemsize],dt).reshape(-1,c)
    p=j['meshes'][0]['primitives'][0];P=acc(p['attributes']['POSITION']);U=acc(p['attributes']['TEXCOORD_0']);I=acc(p['indices']).reshape(-1,3);J=acc(p['attributes']['JOINTS_0']);W=acc(p['attributes']['WEIGHTS_0'])
    ti=j['materials'][0]['pbrMetallicRoughness']['baseColorTexture']['index'];im=j['images'][j['textures'][ti]['source']];v=j['bufferViews'][im['bufferView']];pic=Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB').resize((1024,1024),Image.LANCZOS);pic.save(f'/tmp/kt/{n}.png')
    # height and joint of every bit of the picture
    Y=np.full((1024,1024),-1,np.float32);names=[j['nodes'][q]['name'] for q in j['skins'][0]['joints']];main=J[np.arange(len(J)),W.argmax(1)];jm=Image.new('L',(1024,1024),255);dj=ImageDraw.Draw(jm);ym=Image.new('F',(1024,1024),-1);dy=ImageDraw.Draw(ym);zm=Image.new('F',(1024,1024),0);dz=ImageDraw.Draw(zm);xm=Image.new('F',(1024,1024),0);dx=ImageDraw.Draw(xm)
    for t in I:
        q=[(float(U[i,0])*1024,float(U[i,1])*1024) for i in t];w=2
        for d,val in((dj,int(main[t[0]])),(dy,float(P[t,1].mean())),(dz,float(P[t,2].mean())),(dx,float(P[t,0].mean()))):d.polygon(q,fill=val,outline=val)
    np.savez(f'/tmp/kt/{n}.npz',j=np.asarray(jm),y=np.asarray(ym),z=np.asarray(zm),x=np.asarray(xm),names=names);print(n,pic.size,names[:6])

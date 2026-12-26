import zipfile,glob,re,os,json
O='/home/claude/assets/ph/'
for f in sorted(glob.glob('/mnt/user-data/uploads/*gltf.zip')):
    n=re.sub(r'^[0-9a-f]{8}-','',os.path.basename(f));n=re.sub(r'_4k[._]gltf\.zip$','',n).lower();d=O+n
    if os.path.exists(d): print('again',n);continue
    os.makedirs(d);z=zipfile.ZipFile(f);z.extractall(d);g=glob.glob(d+'/**/*.gltf',recursive=True)
    j=json.load(open(g[0]));t=sum(j['accessors'][p['indices']]['count']//3 for m in j['meshes'] for p in m['primitives']);print(f"{n:32s} {os.path.getsize(f)//1048576:3d}MB {t:7d} tris  mats {len(j['materials'])}  {[x['name'] for x in j['nodes']][:12]}")

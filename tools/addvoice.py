# Adds newly recorded lines to the packs without packing everything again: python3 addvoice.py new.json (from the folder with out/ in it)
import json,glob,os,sys
A='/home/claude/scifi-rpg/assets/voice/';ix=json.load(open(A+'index.json'));f=min(glob.glob(A+'v*.mp3'),key=os.path.getsize);n=int(os.path.basename(f)[1:-4])
for k in json.load(open(sys.argv[1])):
    p=f'out/{k}.mp3'
    if k in ix or not os.path.exists(p):continue
    b=open(p,'rb').read();ix[k]=[n,os.path.getsize(f),len(b)];open(f,'ab').write(b);print('added',k)
json.dump(ix,open(A+'index.json','w'),separators=(',',':'))

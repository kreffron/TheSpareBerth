# The same piece can be in two kits. The position list goes on using whichever one it has always named, so that a level already built doesn't lose it
#   python3 tools/place_names.py /tmp/places_all.json unreal/SpareBerth/Content/Data/placements.json /tmp/places_all2.json
import json,sys
a=json.load(open(sys.argv[1]));b=json.load(open(sys.argv[2]))['places'];old={}
for p in b.values():
    for k in p['pieces']:old.setdefault(k.split('/')[-1],k)
n=0
for name,p in a.items():
    if name=='LOOK':continue
    out={}
    for k,v in p['pieces'].items():
        o=old.get(k.split('/')[-1],k);n+=o!=k;out.setdefault(o,[]).extend(v)
    p['pieces']=out
json.dump(a,open(sys.argv[3],'w'));print('kept the old name for',n,'places with pieces in',len(a)-1)

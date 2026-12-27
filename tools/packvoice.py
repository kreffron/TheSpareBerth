# Puts new recordings into the packs, and takes out lines nobody says any more. Packs that needn't change aren't touched.
#   python3 packvoice.py lines.json <folder of new mp3s>
import json,sys,os,re
sys.path.insert(0,os.path.dirname(__file__))
src=open(os.path.join(os.path.dirname(__file__),'tightvoice.py')).read()
head=src.split('def one(k)')[0].replace("P={n:open","P={} and {n:open");exec(head)
L=json.load(open(sys.argv[1]));D=sys.argv[2];OLD=json.load(open(sys.argv[3])) if len(sys.argv)>3 else ix
have={k:v for k,v in OLD.items() if k in L};dead=set(range(0))
packs={}
for k,(n,s,l) in OLD.items():packs.setdefault(n,[]).append((s,k,l))
touched={n for n,v in packs.items() if any(k not in L for _,k,_ in v)}
data={n:open(A+f'v{n}.mp3','rb').read() for n in touched}
used={n:sum(l for _,k,l in v if k in L) for n,v in packs.items()}
new=[k for k in L if k not in have and os.path.exists(f'{D}/{k}.mp3')]
room=sorted(touched,key=lambda n:used[n])[:12];add={n:[] for n in room}
clips={k:tight(open(f'{D}/{k}.mp3','rb').read()) for k in new}
for k in new:n=min(room,key=lambda q:used[q]);add[n].append(k);used[n]+=len(clips[k])
out=dict(have)
for n in touched:
    b=bytearray()
    for s,k,l in sorted(packs[n]):
        if k in L:out[k]=[n,len(b),l];b+=data[n][s:s+l]
    for k in add.get(n,[]):out[k]=[n,len(b),len(clips[k])];b+=clips[k]
    open(A+f'v{n}.mp3','wb').write(b)
json.dump(out,open(A+'index.json','w'),separators=(',',':'))
print('packs changed',len(touched),'new clips',len(new),'still missing',[L[k]['t'][:40] for k in L if k not in out],'total MiB',sum(os.path.getsize(A+f'v{n}.mp3') for n in packs)/2**20,'changed MiB',sum(os.path.getsize(A+f'v{n}.mp3') for n in touched)/2**20,'biggest',max(used.values())/2**20)

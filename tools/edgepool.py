# Sets rules/edges.js from several batches of plays at once, each played with its own edges. Better than going round and round with edgenudge.py, which chases noise:
# seven plays of a fight in one game are nearly the same sample.   python3 tools/edgepool.py edgesA.js 'A_%d_*.json' edgesB.js 'B_%d_*.json' …      (%d: 1 Normal, 2 Hard, 3 Tough)
import json,sys,math,re,glob,collections
src=open('tools/edgefit.py').read();BIG=re.compile(re.search(r"BIG=re\.compile\(r'([^']*)'",src)[1]);L=lambda p:math.log(p/(1-p))
ACT={'a1':0,'pp':1,'om':1,'tn':1,'br':1,'ac':2,'ch':2};TARGET={1:[.97,.93,.90],2:[.80,.75,.70],3:[.90,.85,.80]};BOSS={k:int(u)/100 for u,l in json.load(open('tools/bosses.json')).items() if u.isdigit() for k in l};OVER={1:.008,2:.012,3:.01}
def load(f):return {k:[float(x) for x in v.split(',')] for k,v in re.findall(r'"((?:[^"])+)":\[([^\]]+)\]',open(f).read())}
def edge(E,k,d):
    t=E.get(k)
    if not t:return 1.0 if d==1 else 0.0
    return t[0] if d==1 else t[1] if d==2 else t[2] if len(t)>2 else (t[0]+t[1])/2
a=sys.argv[1:];B=[(load(a[i]),a[i+1]) for i in range(0,len(a),2)];cur=load('rules/edges.js')
D=collections.defaultdict(list);W={}
for E,pat in B:
    for d in(1,2,3):
        for f in glob.glob(pat.replace('%d',str(d))):
            for o in json.load(open(f)):
                if o['n']:k=o['place']+'|'+o['lead'];D[k,d].append((edge(E,k,d),o['w'],o['n']));W[k]=(o.get('world'),o['lv'])
# how much one step of edge is worth, from the same fight played at different edges
num=den=0
for v in D.values():
    g=collections.defaultdict(lambda:[0,0])
    for e,w,n in v:g[e][0]+=w;g[e][1]+=n
    if len(g)<2:continue
    pts=[(e,L((w+2)/(n+2.4)),n) for e,(w,n) in g.items() if n>=14]
    if len(pts)<2:continue
    N=sum(p[2] for p in pts);me=sum(p[0]*p[2] for p in pts)/N;ml=sum(p[1]*p[2] for p in pts)/N
    num+=sum(n*(e-me)*(l-ml) for e,l,n in pts);den+=sum(n*(e-me)**2 for e,l,n in pts)
S=-num/den if den else .414;print('one step of edge moves the odds by',round(S,3));S=min(.45,max(.2,S))
out={k:list(v) for k,v in cur.items()};moved=0;pred=collections.defaultdict(lambda:[0,0])
for (k,d),v in D.items():
    world,lv=W[k];act=ACT.get(world,1);t=TARGET[d][act]-BOSS[k] if k in BOSS else min(.985,TARGET[d][act]+OVER[d]);n=sum(q[2] for q in v)
    # the level at which all the batches together would have won as often as they did. (Averaging each batch's own odds flatters a fight that goes very well for one party and very badly for another)
    lo,hi=-8,12;won=sum(q[1] for q in v)+1.2*t
    for _ in range(40):
        c=(lo+hi)/2;e_=sum(q[2]/(1+math.exp(-(c-S*q[0]))) for q in v)+1.2*t
        if e_<won:lo=c
        else:hi=c
    now=edge(cur,k,d);want=(c-L(t))/S;new=now+(want-now)*n/(n+9);new=max(-10,min(13,round(new*2)/2))
    e=out.setdefault(k,[1.0,0.0])
    if d==3:
        while len(e)<3:e.append((e[0]+e[1])/2)
    e[d-1]=new;moved+=abs(new-now);pred[world,d][0]+=n/(1+math.exp(-(c-S*new)));pred[world,d][1]+=n
open('rules/edges.js','w').write('// Made by tools/edge.mjs, tools/edgefit.py, tools/edgenudge.py and tools/edgepool.py. How far each fight is pushed: [Normal, Hard], and sometimes a third for Tough\nexport const EDGE={\n'+',\n'.join(f' {json.dumps(k,ensure_ascii=False)}:[{",".join(f"{x:g}" for x in v)}]' for k,v in sorted(out.items()))+'\n};\n')
print(len(D),'moved by',round(moved/max(1,len(D)),2),'on average');print({d:{w:round(100*pred[w,d][0]/pred[w,d][1]) for w in ACT if pred[w,d][1]} for d in(1,3,2)})

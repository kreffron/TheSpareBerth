# Makes rules/shut.js: squares that are open on the plan but have something standing in them, so that a fight and a walk agree about where you can stand.
# Two sorts go in, and only if they're so in every saved moment of the place:
#   squares the walking view already won't let you into (tile_ray6's "shut" list, taken with the new game/solid.js in)
#   squares at least half full of scenery you could walk through (tile_ray5, with game/solid.js emptied)
# Left alone: every square the story stands anybody on or sends you to, and anything in argv 6 (a list of [place,x,y] that a check has asked for back).
# Nothing may be cut off by it: a pocket with nothing of the story's in it is shut as well, and a pocket with something in it gets a way out.
#   node /tmp/rmaps.mjs (the plans, before this table), then
#   python3 tools/shut.py /tmp/raw_solid.json /tmp/new_solid.json /tmp/maps.json /tmp/rmaps.json /tmp/allat.json [/tmp/back.json]
import json,sys,re,glob,collections
S=json.load(open(sys.argv[1]));N=json.load(open(sys.argv[2]));maps=json.load(open(sys.argv[3]));M=json.load(open(sys.argv[4]));A=json.load(open(sys.argv[5]));TS=1.5
back=collections.defaultdict(set)
if len(sys.argv)>6:
    for p,x,y in json.load(open(sys.argv[6])):back[p].add((x,y))
keep=collections.defaultdict(set)
for q in A:keep[q['place']].add((q['x'],q['y']))
for f in glob.glob('rules/*.js'):
    s=open(f).read()
    for m in re.finditer(r"(?:at:|meet:|move\(|'move',)\[?'([a-z]+)',(\d+),(\d+)",s):keep[m[1]].add((int(m[2]),int(m[3])))
    # anything at all that names a place and a square: go($,'suites',1,5), ['door',3,4], and so on
    for m in re.finditer(r"'([a-z]+)',\s*(\d+),\s*(\d+)",s):
        if m[1] in maps:keep[m[1]].add((int(m[2]),int(m[3])))
    for m in re.finditer(r"\b([a-z]+):\s*\[(\d+),\s*(\d+)[\],]",s):
        if m[1] in maps:keep[m[1]].add((int(m[2]),int(m[3])))
    for m in re.finditer(r"D\('([a-z]+)','([a-z]+)',(\d+),(\d+),[^\[]*\[(\d+),(\d+)\]",s):keep[m[1]].add((int(m[3]),int(m[4])));keep[m[2]].add((int(m[5]),int(m[6])))
    for m in re.finditer(r"\.(?:talk|stand|thing)\('([a-z]+)','\w+',(\d+),(\d+)",s):keep[m[1]].add((int(m[2]),int(m[3])))
    for m in re.finditer(r"^  ([a-z]+)\(\$,p\w*\)\{(.*)$",s,re.M):
        for q in re.finditer(r"\bp\('[\w-]+',(\d+),(\d+)",m[2]):keep[m[1]].add((int(q[1]),int(q[2])))
    # who:[[id,x,y,turn]] in a side story's step, and at:[place,x,y,label]
    for m in re.finditer(r"at:\['([a-z]+)',(\d+),(\d+)[^\]]*\](?:,who:\[((?:\[[^\]]*\],?)+)\])?",s):
        keep[m[1]].add((int(m[2]),int(m[3])))
        for q in re.finditer(r"\['?\w+'?,(\d+),(\d+)",m[4] or ''):keep[m[1]].add((int(q[1]),int(q[2])))
# Some places were laid out again after the story was written: the story's squares are moved to where they are now (rules/where.js). Keep both
try:
    MV=json.load(open('/tmp/moved.json'))
    for p_ in list(keep):
        for x,y in list(keep[p_]):
            for a_,b_,c_,d_,dx,dy in MV.get(p_,[]):
                if a_-.5<=x<c_+.5 and b_-.5<=y<d_+.5:keep[p_].add((x+dx,y+dy));break
except FileNotFoundError:pass
per=collections.defaultdict(list);shut=collections.defaultdict(list)
for f,v in S.items():
    W,H=maps[v['place']];per[v['place']].append({(round((x+W*TS/2)/(TS/4)-.5),round((z+H*TS/2)/(TS/4)-.5)) for x,z,h in v['solid'] if h>.5})
for f,v in N.items():shut[v['place']].append({tuple(t) for t in v['shut']})
def parts(m,W,H,opn):
    seen={};n=0
    for y in range(H):
        for x in range(W):
            if (x,y) in seen or not opn(x,y):continue
            n+=1;st=[(x,y)];seen[x,y]=n
            while st:
                a,b=st.pop()
                for d,e in((1,0),(-1,0),(0,1),(0,-1)):
                    q=(a+d,b+e)
                    if 0<=q[0]<W and 0<=q[1]<H and q not in seen and opn(*q):seen[q]=n;st.append(q)
    return seen
out={};tot=collections.Counter()
for p in sorted(per):
    m=M[p];H=len(m);W=len(m[0]);op0=lambda x,y:m[y][x] in '.^'
    full=collections.Counter((i//4,j//4) for i,j in set.intersection(*per[p]))
    C={t for t in set.intersection(*shut[p]) if op0(*t)}|{t for t,n in full.items() if n>=8 and 0<=t[0]<W and 0<=t[1]<H and op0(*t)}
    C-=keep[p];C-=back[p];tot['asked']+=len(C)
    if not C:continue
    was=parts(m,W,H,op0)
    while True:
        now=parts(m,W,H,lambda x,y:op0(x,y) and (x,y) not in C);by=collections.defaultdict(lambda:collections.defaultdict(list))
        for t,k in now.items():by[was[t]][k].append(t)
        fix=False
        for w,ks in by.items():
            if len(ks)<2:continue
            main=max(ks.values(),key=len)
            for k,ts in ks.items():
                if ts is main:continue
                if not any(t in keep[p] or t in back[p] for t in ts):
                    if len(ts)<=12:C|=set(ts);tot['pockets shut']+=len(ts);fix=True;continue
                # a way out: the shortest way through shut squares to the main piece
                goal=set(main);prev={t:None for t in ts};q=list(ts);end=None
                for t in q:
                    if t in goal:end=t;break
                    for d,e in((1,0),(-1,0),(0,1),(0,-1)):
                        u=(t[0]+d,t[1]+e)
                        if 0<=u[0]<W and 0<=u[1]<H and u not in prev and op0(*u):prev[u]=t;q.append(u)
                while end is not None:
                    if end in C:C.discard(end);tot['opened again']+=1
                    end=prev[end]
                fix=True
        if not fix:break
    if C:out[p]=sorted(C,key=lambda t:(t[1],t[0]));tot['shut']+=len(C)
open('rules/shut.js','w').write('// Made by tools/shut.py. Squares that are open on the plan and have something standing in them, in every moment of the place: [x,y,x,y,…].\n// A fight treats them as low cover that can’t be stood on or blown up, which is what the walking view already does.\nexport const SHUT='+json.dumps({p:[v for t in l for v in t] for p,l in out.items()},separators=(',',':')).replace('"','')+';\n')
print(dict(tot),len(out),'places')

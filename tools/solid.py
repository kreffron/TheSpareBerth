# Turns the list of walk-through scenery (tile_ray4 in the preview rig: every quarter of a tile that's got something solid over it at knee to head height,
# and that the outlines in game/bump.js had missed) into game/solid.js. Leaves alone every tile that the story stands anybody on, or sends you to.
#   python3 tools/solid.py /tmp/t4_solid.json /tmp/allat.json /tmp/maps.json /tmp/t4.json
import json,sys,re,glob,collections
S=json.load(open(sys.argv[1]));A=json.load(open(sys.argv[2]))
NOT=re.compile(r'^(PlaneGeometry|rv_dust|steps|lunch|taxi_glow|glow|lamp|sky|cols|heat$)|taxi|dust|sail|smoke',re.I);LOW=.5
maps=json.load(open(sys.argv[3])) # place -> [W,H]
keep=collections.defaultdict(set)
for q in A:keep[q['place']].add((q['x'],q['y']))
for f in glob.glob('rules/*.js'):
    s=open(f).read()
    for m in re.finditer(r"(?:at:|meet:|move\(|'move',)\[?'([a-z]+)',(\d+),(\d+)",s):keep[m[1]].add((int(m[2]),int(m[3])))
    for m in re.finditer(r"D\('([a-z]+)','([a-z]+)',(\d+),(\d+),[^\[]*\[(\d+),(\d+)\]",s):keep[m[1]].add((int(m[3]),int(m[4])));keep[m[2]].add((int(m[5]),int(m[6])))
    for m in re.finditer(r"\.(?:talk|stand|thing)\('([a-z]+)','\w+',(\d+),(\d+)",s):keep[m[1]].add((int(m[2]),int(m[3])))
    # spots written out by hand: “  prom($,p){ … p('id',x,y,”
    for m in re.finditer(r"^  ([a-z]+)\(\$,p\w*\)\{(.*)$",s,re.M):
        for q in re.finditer(r"\bp\('[\w-]+',(\d+),(\d+)",m[2]):keep[m[1]].add((int(q[1]),int(q[2])))
# Somebody stood right in a thing: then it must count, so that they get moved out of it
if len(sys.argv)>4:
    for o in json.load(open(sys.argv[4])):
        if o['kind'].startswith('somebody') and not str(o.get('who','')).startswith(('dead','twelve')):keep[o['place']].discard((o['x'],o['y']))
out={};n=0;TS=1.5
for p,L in sorted(S.items()):
    W,H=maps[p];C={}
    for x,z,h,name in L:
        if h<=LOW or NOT.search(name.split('<')[0]):continue
        i=round((x+W*TS/2)/(TS/4)-.5);j=round((z+H*TS/2)/(TS/4)-.5)
        if (i//4,j//4) in keep[p]:continue
        C[i,j]=1
    R=[]
    while C:
        # one lump at a time: what touches what
        st=[next(iter(C))];lump=set(st);del C[st[0]]
        while st:
            a,b=st.pop()
            for d,e in((1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
                if (a+d,b+e) in C:del C[a+d,b+e];lump.add((a+d,b+e));st.append((a+d,b+e))
        if len(lump)<2:continue
        rs=[]
        while lump:
            a,b=min(lump,key=lambda q:(q[1],q[0]));w=1
            while (a+w,b) in lump:w+=1
            h=1
            while all((a+k,b+h) in lump for k in range(w)):h+=1
            for k in range(w):
                for l in range(h):lump.discard((a+k,b+l))
            rs+=[a,b,w,h]
        R.append(rs)
    if R:out[p]=R;n+=sum(len(r)//4 for r in R)
open('game/solid.js','w').write('// Made by tools/solid.py. Scenery that’s got no outline of its own: for each place, lumps of [x, y, width, depth] in quarters of a tile.\nexport const SOLID='+json.dumps(out,separators=(',',':')).replace('"','')+';\n')
print(len(out),'places',n,'boxes')

# Moves rules/edges.js towards the targets, from a check on fresh games: python3 tools/edgenudge.py normal.json hard.json
import json,sys,math,re
src=open('tools/edgefit.py').read();BIG=re.compile(re.search(r"BIG=re\.compile\(r'([^']*)'",src)[1])
E={k:v for k,v in re.findall(r'"((?:[^"])+)":\[([^\]]+)\]',open('rules/edges.js').read())};E={k:[float(x) for x in v.split(',')] for k,v in E.items()}
L=lambda p:math.log(p/(1-p))
for i,f in enumerate(sys.argv[1:3]):
    T={}
    for o in json.load(open(f)):
        if o['n']:q=T.setdefault(o['place']+'|'+o['lead'],[0,0,[]]);q[0]+=o['w'];q[1]+=o['n'];q[2]+=o['lv']
    for k,(w,n,lv) in T.items():
        l=sorted(lv)[len(lv)//2];b=BIG.search(k);t=((.96,.82) if l<=2 else (.94,.76) if l<=4 else (.84,.62) if b else (.92,.73))[i]
        p=(w+4*t)/(n+4);d=(L(min(.985,p))-L(t))/.30*.9;e=E.setdefault(k,[2,0]);e[i]=round(max(-10,min(13,e[i]+max(-6,min(5,d))))*2)/2
out=dict(sorted(E.items()));open('rules/edges.js','w').write('// Made by tools/edge.mjs, tools/edgefit.py and tools/edgenudge.py. How far each fight is pushed: [Normal, Hard], and sometimes a third for Tough\nexport const EDGE={\n'+',\n'.join(f' {json.dumps(k,ensure_ascii=False)}:[{v[0]:g},{v[1]:g}'+(f',{v[2]:g}' if len(v)>2 else '')+']' for k,v in out.items())+'};\n');print(len(out))

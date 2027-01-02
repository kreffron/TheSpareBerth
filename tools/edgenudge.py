# Moves rules/edges.js towards the targets, from a check on fresh games.
#   python3 tools/edgenudge.py normal*.json -- hard*.json [-- tough*.json]
# The targets rise through the story: Act 1 is kind, Act 3 isn't. The fight that ends a chapter sits under its act.
#            Act 1  Act 2  Act 3
#   Normal    97     93     90
#   Tough     90     85     80
#   Hard      80     75     70
import json,sys,math,re
src=open('tools/edgefit.py').read();BIG=re.compile(re.search(r"BIG=re\.compile\(r'([^']*)'",src)[1])
E={k:v for k,v in re.findall(r'"((?:[^"])+)":\[([^\]]+)\]',open('rules/edges.js').read())};E={k:[float(x) for x in v.split(',')] for k,v in E.items()}
L=lambda p:math.log(p/(1-p))
ACT={'a1':0,'pp':1,'om':1,'tn':1,'br':1,'ac':2,'ch':2}
TARGET=[[.97,.93,.90],[.80,.75,.70],[.90,.85,.80]]   # by file group: Normal, Hard, Tough; then by act
UNDER=[.06,.09,.075]                                   # how far a chapter's last fight sits under its act
OVER=[.008,.012,.01]                                   # …and the rest a shade over, so that the act still comes out right
a=sys.argv[1:];groups=[[]]
for x in a:
    if x=='--':groups.append([])
    else:groups[-1].append(x)
if len(groups)==1 and len(groups[0])==2:groups=[[groups[0][0]],[groups[0][1]]]
BOSS={k:int(u)/100 for u,l in json.load(open('tools/bosses.json')).items() if u.isdigit() for k in l}
def target(i,act,big,lv):
    t=TARGET[i][act]
    return min(.985,t-big if big else t+OVER[i]+(.01 if lv<=2 and i==0 else 0))
for i,files in enumerate(groups[:3]):
    T={}
    for f in files:
        for o in json.load(open(f)):
            if o['n']:q=T.setdefault(o['place']+'|'+o['lead'],[0,0,[],o.get('world')]);q[0]+=o['w'];q[1]+=o['n'];q[2]+=o['lv']
    for k,(w,n,lv,world) in T.items():
        l=sorted(lv)[len(lv)//2];act=ACT.get(world,0 if l<=7 else 1 if l<=16 else 2);t=target(i,act,BOSS.get(k,0),l)
        p=(w+4*t)/(n+4);d=(L(min(.985,max(.02,p)))-L(t))/.41*.9;e=E.setdefault(k,[2,0]);d=max(-6,min(5,d))
        if i<2:e[i]=round(max(-10,min(13,e[i]+d))*2)/2
        else:
            mid=(e[0]+e[1])/2;base=e[2] if len(e)>2 else mid;new=round(max(-10,min(13,base+d))*2)/2
            if abs(new-mid)>=1 or len(e)>2:
                if len(e)>2:e[2]=new
                else:e.append(new)
out=dict(sorted(E.items()));open('rules/edges.js','w').write('// Made by tools/edge.mjs, tools/edgefit.py and tools/edgenudge.py. How far each fight is pushed: [Normal, Hard], and sometimes a third for Tough\nexport const EDGE={\n'+',\n'.join(f' {json.dumps(k,ensure_ascii=False)}:[{v[0]:g},{v[1]:g}'+(f',{v[2]:g}' if len(v)>2 else '')+']' for k,v in out.items())+'};\n');print(len(out),sum(1 for v in out.values() if len(v)>2),'with a Tough number of their own')

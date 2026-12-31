# Reads what tools/edge.mjs measured and writes rules/edges.js. python3 tools/edgefit.py /tmp/edge1_*.json -- /tmp/edge2_*.json
import json,sys,math,re
G=[-6,-3,0,3,6,10];a=sys.argv[1:];k=a.index('--')
BIG=re.compile(r'Sable|Lisle|Harker|Voll|Dredger|Old Gardener|Old Plow|The Lung|Ship-Lifter|Twelfth|Masked Colonel|Order Captain|Doyle|House Captain|Brandt|Dockmaster|Adept|Halloran|Trawler|Boarding Sergeant|Deputy Crane|The Digger$|Wrecker Chief|Hogg|Merrily')
def load(fs):
    D={}
    for f in fs:
        for o in json.load(open(f)):
            if 'g' not in o:continue
            q=D.setdefault(o['place']+'|'+o['lead'],{'g':[[0,0] for _ in G],'lv':[],'kind':o['kind']});q['lv']+=o['lv']
            for i,(w,n) in enumerate(o['g']):q['g'][i][0]+=w;q['g'][i][1]+=n
    return D
def fit(g):
    # win = 1/(1+exp(b*(e-m))), with a gentle pull towards an ordinary slope
    best=None
    for b in[.12,.18,.25,.33,.42,.55,.75]:
        for m in[x*.5 for x in range(-24,61)]:
            l=-((math.log(b/.33))**2)*1.5-((m-8)/14)**2
            for e,(w,n) in zip(G,g):
                p=min(.995,max(.005,1/(1+math.exp(b*(e-m)))));l+=w*math.log(p)+(n-w)*math.log(1-p)
            if best is None or l>best[0]:best=(l,b,m)
    return best[1:]
def goal(key,o,hard):
    lv=sorted(o['lv'])[len(o['lv'])//2];big=BIG.search(key)
    if lv<=2:return .82 if hard else .96
    if lv<=4:return (.76 if hard else .94)
    return (.62 if hard else .83) if big else (.72 if hard else .91)
def solve(D,hard):
    R={}
    for k,o in D.items():
        b,m=fit(o['g']);p=goal(k,o,hard);e=m+math.log(1/p-1)/b;R[k]=round(max(-8,min(13,e))*2)/2
    return R
N,H=solve(load(a[:k]),0),solve(load(a[k+1:]),1);mn=sorted(N.values())[len(N)//2];mh=sorted(H.values())[len(H)//2]
out={k:[N.get(k,mn),H.get(k,mh)] for k in sorted({*N,*H})}
print(len(out),'median',mn,mh,'capped',[k for k,v in out.items() if v[0]>=13 or v[1]>=13][:20]);print('floor',[ (k,v) for k,v in out.items() if min(v)<=-6][:20])
open('rules/edges.js','w').write('// Made by tools/edge.mjs and tools/edgefit.py. How far each fight is pushed: [Normal, Hard]\nexport const EDGE={\n'+',\n'.join(f' {json.dumps(k,ensure_ascii=False)}:[{v[0]:g},{v[1]:g}]' for k,v in out.items())+'};\n')

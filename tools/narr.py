# every line of narration in the story, numbered, so that it can be cut. narr.py list [file…]
import re,glob,sys,json
SKIP={'data','engine','ai','places','where','tricks','arts','tops','hero','classes','flight','loot','stims','powers','xp','builder','craft','cards'}
def lines(f):
    t=open(f).read();out=[]
    # ['','…'] in say lists
    for m in re.finditer(r"\['',\s*('((?:[^'\\]|\\.)*)'|`([^`$]*)`)\]",t):
        s=m.group(2) if m.group(2) is not None else m.group(3);out.append((m.start(),m.end(),'arr',s))
    # unprefixed lines in tell/choose templates
    for m in re.finditer(r"`((?:[^`\\]|\\.)*)`",t):
        b=m.group(1);p=m.start(1)
        if '\n' not in b and not re.match(r'^[A-Z*“"]',b):continue
        for l in re.finditer(r"[^\n]+",b):
            s=l.group(0);u=s.strip()
            if not u or re.match(r"^[a-z@][\w@]*[!~]?:\s",u) or '${' in u or len(u.split())<3:continue
            out.append((p+l.start()+(len(s)-len(s.lstrip())),p+l.end(),'tpl',u))
    out.sort();return t,out

def sents(s):
    # split into sentences, keeping what's between
    s=re.sub(r"\\'","\x01",s)
    q=re.split(r"(?<=[.!?…])(?<!\bMr\.)(?<!\bMrs\.)(?<!\bDr\.)(?<!\bMs\.)(?<!\bSt\.)([”\"*’]*)\s+(?=[A-Z“\"*‘(…\d])",s)
    out=[];k=0
    while k<len(q):
        x=q[k]+(q[k+1] if k+1<len(q) else '');out.append(x.replace("\x01","\\'"));k+=2
    return out
def speech(t):
    o=[]
    for m in re.finditer(r"\['([a-z@][\w@]*[!~]?)',\s*(?:\$\.next\([^\[]*\[)?'((?:[^'\\]|\\.)*)'",t):o.append((m.start(),m.group(1),m.group(2)))
    for m in re.finditer(r"`((?:[^`\\]|\\.)*)`",t):
        for l in re.finditer(r"(?:^|\n)[ \t]*([a-z@][\w@]*[!~]?):\s([^\n]+)",m.group(1)):o.append((m.start(1)+l.start(1),l.group(1),l.group(2)))
    for m in re.finditer(r"(?:choose|ask)\(\$?,?\s*'((?:[^'\\]|\\.)*)'",t):o.append((m.start(),'??',m.group(1)))
    return o
def show(f,cut=7):
    t,o=lines(f);L=[(a,'N',i,s) for i,(a,b,k,s) in enumerate(o)]+[(a,'S',w,s) for a,w,s in speech(t)]
    L.sort(key=lambda x:x[0]);fn=[(m.start(),m.group(1)) for m in re.finditer(r"\n(?:export )?(?:async )?(?:function|const) (\w+)",t)];fi=0;row=[]
    def flush():
        if row:print('  '+(' · '.join(row) if len(row)<3 else row[0]+' … '+row[-1]));row.clear()
    for a,k,i,s in L:
        n=None
        while fi<len(fn) and fn[fi][0]<a:n=fn[fi][1];fi+=1
        if n:flush();print('#',n)
        if k=='N':
            flush();q=sents(s);print(f'{i}| '+' /'.join((str(j+1) if len(q)>1 else '')+x for j,x in enumerate(q)).replace("\\'","'"))
        else:
            w=s.replace("\\'","'").split();row.append(i+': '+' '.join(w[:cut])+('…' if len(w)>cut else ''))
    flush()
def apply(f,edits):
    t,o=lines(f);b=sum(len(x[3].split()) for x in o);R=[]
    for l in edits.strip().split('\n'):
        l=l.strip()
        if not l:continue
        if '>' in l and re.match(r'^\d+>',l):
            i,x=l.split('>',1);R.append((int(i),x.strip()));continue
        for tok in l.split():
            i,k=tok.split('=') if '=' in tok else (tok,'0');i=int(i)
            if k=='0':R.append((i,None));continue
            q=sents(o[i][3]);keep=[int(z) for z in k.split(',')];
            if max(keep)>len(q):print('  !! line',i,'has',len(q));keep=[z for z in keep if z<=len(q)] or [1]
            R.append((i,' '.join(q[z-1] for z in keep)))
    assert len({i for i,_ in R})==len(R),'twice: '+str([i for i,_ in R if [j for j,_ in R].count(i)>1])
    for i,x in sorted(R,reverse=True):
        a,e,k,s=o[i]
        if k=='arr':
            if x is None:
                m=re.match(r"\s*,",t[e:])
                if m:e+=m.end()
                else:
                    m=re.search(r",\s*$",t[:a])
                    if m:a=m.start()
                t=t[:a]+t[e:]
            else:
                y=x.replace("\\'","\x01").replace("'","\\'" if "’" not in s and "\\'" in s else "’").replace("\x01","\\'");t=t[:a]+"['','"+y+"']"+t[e:]
        else:
            if x is None:
                # drop the whole line
                n=re.match(r"[ \t]*\n",t[e:])
                p=t.rfind('\n',0,a)
                if n and t[p+1:a].strip()=='' :t=t[:p+1]+t[e+n.end():]
                elif p>=0 and t[p+1:a].strip()=='':t=t[:p]+t[e:]
                elif n:t=t[:a]+re.sub(r"^[ \t]*\n[ \t]*","",t[e:])
                else:t=t[:a]+t[e:]
            else:t=t[:a]+x+t[e:]
    open(f,'w').write(t);_,o2=lines(f);c=sum(len(x[3].split()) for x in o2);print(f.split('/')[-1],'narration',b,'->',c,f'(-{100*(b-c)//max(b,1)}%)')
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1]=='show':
    
        for f in sys.argv[2:]:print('=====',f);show(f'rules/{f}.js')
elif __name__=='__main__' and len(sys.argv)>1 and sys.argv[1]=='apply':
    apply(f'rules/{sys.argv[2]}.js',sys.stdin.read())
elif __name__=='__main__':
    tot=0;r=[]
    for f in sorted(glob.glob('rules/*.js')):
        n=f.split('/')[-1][:-3]
        if n in SKIP:continue
        t,o=lines(f);w=sum(len(x[3].split()) for x in o)
        say=sum(len(re.sub(r"\\'","'",m).split()) for m in re.findall(r"\['[a-z@][\w@]*[!~]?','((?:[^'\\]|\\.)*)'\]",t))+sum(len(l.split())-1 for b in re.findall(r"`((?:[^`\\]|\\.)*)`",t) for l in b.split('\n') if re.match(r"^\s*[a-z@][\w@]*[!~]?:\s",l))
        r.append((w,say,len(o),n));tot+=w
    r.sort(reverse=True);print('narration',tot,'speech',sum(x[1] for x in r))
    for x in r:print(x[3],'narr',x[0],'speech',x[1],'lines',x[2])

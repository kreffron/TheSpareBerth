# The whole script as something to read. First: node tools/play.mjs 6 (plays the game through and writes every.json). Then: python3 tools/script.py every.json docs/SCRIPT.md 1.38
import json,sys
W={'Kestrel and Inari':'kestrel town works intake under guard mine gallery deep flats bay candle floor skin cutter','The Perpetua':'prom suites casino crew opera drive ninth garden baggage glass helm','Ombra':'terrace rain moot laststep hollow lantern mere thirteen seedhouse choir eleven','Tern':'post strand skerry thing farlight larder kettle seabed mile hulk redoubt relief','Brendan’s Rest':'stair door orchard cells stones wards refectory library plague undercroft causeway cloister','Secunda':'arrivals long spine meadow lanes residence dark chamber','Chicago':'pier loop union nave river tower el tunnel lungs dunes six'}
at={p:w for w,l in W.items() for p in l.split()};D=json.load(open(sys.argv[1]));out={(w,k):[] for w in W for k in(0,1)};now='Kestrel and Inari'
names={'you':'YOU','@':'A VOICE'}
def line(who,t):
    if who=='?':
        q,_,o=t.partition('  [');return f"**You choose.** {q} [{o}" if o else f"**You choose.** {q}"
    if who=='>':return '> '+t
    return f"**{names.get(who,who.upper())}** {t}" if who else f"_{t.replace('*','')}_"
seen=set();n=0
for s in D:
    if s['place'] in at:now=at[s['place']]
    b=[]
    for w,t in s['lines']:
        if w in('?','>') or t not in seen:b.append(line(w,t))
        if w not in('?','>'):seen.add(t)
    if not any(not x.startswith(('>','**You choose')) for x in b):continue
    out[(now,0 if s['kind']=='main' else 1)].append(f"### {s['label'] or s['place']}\n\n"+'\n\n'.join(b));n+=1
o=[f"# The Spare Berth: the script\n\nEvery scene that turned up in six test games of version {sys.argv[3]}, in the order they first came up. Lines you’ve already read aren’t repeated. `>` marks the answer that was picked. It’s made by a tool, so it always matches the game. Spoilers for everything.\n"]
for w in W:
    for k in(0,1):o.append(f"\n## {w}{': everything else' if k else ''}\n\n"+'\n\n'.join(out[(w,k)]))
open(sys.argv[2],'w').write('\n'.join(o)+'\n');print(n,'scenes',len(' '.join(o).split()),'words')

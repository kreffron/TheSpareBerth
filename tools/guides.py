# Writes the fight guide and the mission tables of the campaign document. First: node tools/fightlist.mjs 30 8; node tools/missions.mjs 8. Then: python3 tools/guides.py 1.51
import json,sys,re,collections,subprocess
V=sys.argv[1];O='/home/claude/scifi-rpg/docs/'
W=collections.OrderedDict([('Act 1: Kestrel and Inari','kestrel town works intake under guard mine gallery deep flats bay candle floor skin cutter six ship'),('The Perpetua','prom suites casino crew opera drive ninth garden baggage glass helm'),('Ombra','terrace rain moot laststep hollow lantern mere thirteen seedhouse choir eleven'),('Tern','post strand skerry larder mile kettle seabed hulk redoubt farlight thing steps relief under2'),('Brendan’s Rest','stair door cloister orchard cells causeway bells wards refectory library plague undercroft stones'),('Secunda','arrivals long spine meadow lanes residence chamber dark'),('Chicago','pier loop union nave river tower lungs dunes el tunnel slips')])
at={p:w for w,l in W.items() for p in l.split()}
PL=json.loads(subprocess.run(['node','-e',"import('/home/claude/scifi-rpg/rules/places.js').then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.PLACES).map(([k,p])=>[k,p.name])))))"],capture_output=True,text=True).stdout)
def short(k):return re.sub(r', (Inari|sealed|where they meet|and the long table|Indiana|under the lake)$','',PL[k])
for k in PL:
    if k not in at and k!='ship' and k!='space':at.setdefault(k,None)
print('no world:',[k for k in at if at[k] is None])
esc=lambda s:(s or '').replace('|','/').replace('\n',' ').strip()
def table(h,rows):return '| '+' | '.join(h)+' |\n|'+'|'.join([' --- ']*len(h))+'|\n'+'\n'.join('| '+' | '.join(esc(str(c)) for c in r)+' |' for r in rows)+'\n'
F=json.load(open('/tmp/fightlist.json'));B=json.loads(subprocess.run(['node','-e',"import('/home/claude/scifi-rpg/rules/bands.js').then(m=>console.log(JSON.stringify([Object.keys(m.WATCH),Object.values(m.BANDS).map(b=>[b.at,b.label,b.foes.map(f=>f[3])])])))"],capture_output=True,text=True).stdout)
watch={k.split('|')[0] for k in B[0]}
def world(p,lv):
    if p=='ship':return 'Act 1: Kestrel and Inari' if min(lv)<7 else 'The Perpetua' if min(lv)<16 else 'Secunda'
    return at.get(p) or 'Other'
D=collections.defaultdict(list)
for f in F:
    if not f['n']:continue
    D[world(f['place'],f['lv'])].append(f)
wins=[f['win'] for f in F if f['n']];o=[f"# The Spare Berth: fights\n",f"The story has {len(F)} different fights in it, as of version {V}, and nobody meets them all: a playthrough that follows the main story has about 55 to 60. This lists each of them, what you’re there to do, and how often a sensible computer player wins it on Normal. The average is {round(sum(wins)/len(wins))}%.\n",
"## How to read the odds\n","The computer plays your whole crew. It always finds a decent move, but it isn’t clever about barrels or the scenery, and it never saves anything for later. Expect a person to do a little worse to begin with, and better once they know the place. **Below 85% is a hard fight.** Tough comes out at about 80%, and Hard at about 70%: there are more of them, they hit harder, and they work together better.\n","## Ways round a fight\n",
"- **Talk, sneak or tinker.** Many story fights offer one try at it before anybody fires. If it works, there’s no fight, and it pays the same.\n- **Catch them out.** Places marked with a star have at least one fight where they’re already standing there when you arrive. Get close without being seen and you can start it yourself: they lose their first turn, and all of you begin hidden.\n- **Go round.** Nine groups aren’t part of any story. You can fight them, talk to them, or leave them alone and take what they’re guarding.\n- **Lose.** Some lost fights carry on into a scene you wouldn’t otherwise see.\n",
"## The nine you can leave alone\n",table(['Where','Who','How many'],[[short(a),l,len(x)] for a,l,x in B[1]])]
G={'leader':'Leader','alarm':'Alarm','hold':'Hold','seize':'Seize','protect':'Protect','ward':'Protect','reach':'Get out','touch':'Work','clock':'Clock','stop':'Stop','':'Beat them'}
for w in list(W)+['Other']:
    L=D.get(w)
    if not L:continue
    L.sort(key=lambda f:(min(f['lv']),f['place']));o.append(f"## {w}\n");rows=[]
    for f in L:
        n=len(f['who']);kinds=[];[kinds.append(re.sub(r' \d+$','',x)) for x in f['who'] if re.sub(r' \d+$','',x) not in kinds]
        rows.append([short(f['place'])+(' ★' if f['place'] in watch else ''),kinds[0]+(f' and {n-1} more' if n>1 else ''),f['text'] or 'Beat them.',f"{min(f['lv'])}" if min(f['lv'])==max(f['lv']) else f"{min(f['lv'])}–{max(f['lv'])}",f"{f['win']}%"])
    o.append(table(['Where','Against','What you’re there to do','Level','Won'],rows))
hard=sorted([f for f in F if f['n']],key=lambda f:f['win'])[:8];o.append('## The hardest eight\n');o.append(table(['Fight','Where','Won'],[[re.sub(r' \d+$','',f['lead']),short(f['place']),f"{f['win']}%"] for f in hard]))
o.append('## What this can’t tell you\n\nWhether any of it’s fun. These numbers come from the computer playing itself, '+format(sum(f['n'] for f in F),',')+' times. Nobody but Kevin has fought these by hand.\n')
open(O+'FIGHTS.md','w').write('\n'.join(o))
Q=json.load(open('/tmp/quests.json'));M=collections.defaultdict(list)
for q in Q:
    if q['id']=='move' or q['id'].startswith('oyel') :continue
    M['Act 1: Kestrel and Inari' if q['act']==1 else at.get(q['place']) or 'Other'].append([q['title'],short(q['place']),q['first']])
json.dump({w:M[w] for w in M},open('/tmp/missions.json','w'));print({w:len(M[w]) for w in M},{w:len(D[w]) for w in D})

# ---- the campaign
T=json.load(open('/tmp/missions.json'));body=open(O+'campaign.src.md',encoding='utf8').read()
def missions(w):return table(['Mission','Starts at','What it’s about'],sorted(T.get(w,[]),key=lambda r:r[1]))
for w,k in [('Act 1: Kestrel and Inari','ACT1'),('The Perpetua','PP'),('Ombra','OM'),('Tern','TN'),('Brendan’s Rest','BR'),('Secunda','AC'),('Chicago','CH')]:
    body=body.replace('{{'+k+'}}',missions(w));body=body.replace('{{N'+k+'}}',str(len(T.get(w,[]))))
body=body.replace('{{V}}',V).replace('{{PLACES}}',str(len(PL)-1)).replace('{{MISSIONS}}',str(sum(len(v) for v in T.values())+1)).replace('{{FIGHTS}}',str(len(F)))
assert '{{' not in body,body[body.index('{{'):][:40];open(O+'CAMPAIGN.md','w',encoding='utf8').write(body)

# A casting sheet for an act: everybody who speaks, on which world, how much, and a line to hear them by. Goes with the recording and with the Unreal build.
# First: node tools/play.mjs 6 (writes every.json), and node tools/people.mjs > /tmp/people.json.   python3 tools/cast.py /tmp/every.json /tmp/people.json 2 > unreal/CAST2.md
import json,sys,collections,re
E=json.load(open(sys.argv[1]));P=json.load(open(sys.argv[2]));act=sys.argv[3]
W={'1':{'Kestrel and Inari':'kestrel town works intake under guard mine gallery deep flats bay candle floor skin cutter'},
   '2':{'The Perpetua':'prom suites casino crew opera drive ninth garden baggage glass helm','Ombra':'terrace rain moot laststep hollow lantern mere thirteen seedhouse choir eleven','Tern':'post strand skerry thing farlight larder kettle seabed mile hulk redoubt relief','Brendan’s Rest':'stair door orchard cells stones wards refectory library plague undercroft causeway cloister'},
   '3':{'Secunda':'arrivals long spine meadow lanes residence dark chamber','Chicago':'pier loop union nave river tower el tunnel lungs dunes six'}}
ALL={p:w for a in W.values() for w,l in a.items() for p in l.split()};mine=set(W[act]);now=None;CREW='juno tomas neve caldis ledger cass moru'.split()
n=collections.Counter();words=collections.Counter();where=collections.defaultdict(collections.Counter);best={};seen=set()
for s in E:
    if s['place'] in ALL:now=ALL[s['place']]
    if now not in mine:continue
    for w,t in s['lines']:
        if w in('','?','>','!','you','@') or (w,t) in seen:continue
        seen.add((w,t));n[w]+=1;words[w]+=len(t.split());where[w][now]+=1
        if 40<=len(t)<=110 and len(t)>len(best.get(w,'')):best[w]=t
        elif w not in best:best[w]=t[:110]
def row(w):
    nm,look=(P.get(w) or [w,None])[:2];return f"| {nm or '(a voice)'} | `{w}` | {('`'+look+'`') if look else 'no body: a voice'} | {', '.join(k for k,_ in where[w].most_common())} | {n[w]} | {words[w]} | {best[w].replace('|','/').replace('*','')} |"
crew=[w for w in CREW if w in n];rest=sorted((w for w in n if w not in CREW),key=lambda w:-n[w]);big=[w for w in rest if n[w]>=15];mid=[w for w in rest if 5<=n[w]<15];small=[w for w in rest if n[w]<5]
H="| Name | id | Look | Where | Lines | Words | A line to hear them by |\n|---|---|---|---|---|---|---|\n"
o=[f"# Act {act}: everybody who speaks\n\nMade by `tools/cast.py` from a play of the whole game six ways. Lines that only turn up on a road not taken in those six aren't counted, so read the numbers as “at least”. The voices in the game today are placeholders: this is the list to cast from when the script's final.\n",
   f"{len(n)} speaking parts, {sum(n.values())} lines, {sum(words.values())} words. The narrator isn't in this list: see `core/narrate.js` for which of the narrator's lines can be acted instead of read.\n",
   f"- The crew: {len(crew)} parts, {sum(n[w] for w in crew)} lines.\n- Leads (15 lines or more): {len(big)} parts, {sum(n[w] for w in big)} lines.\n- Supporting (5 to 14): {len(mid)} parts, {sum(n[w] for w in mid)} lines.\n- Bit parts (under 5): {len(small)} parts, {sum(n[w] for w in small)} lines. These can share actors.\n",
   "Who has to sound like what: Ledger, Brother Anselm and Hadda never use contractions. Moru speaks in the present progressive. Cass says “sir”, and Cass is a he. Chicago people are American. Everybody else is plain, wry and a little British.\n"]
for t,l in(('The crew',crew),('Leads',big),('Supporting',mid),('Bit parts',small)):
    if l:o.append(f"## {t}\n\n{H}"+'\n'.join(row(w) for w in l)+'\n')
print('\n'.join(o))

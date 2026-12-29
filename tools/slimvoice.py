# The copy in Claude has to stay under 256 MB: the biggest voice packs go in at 24 kbit/s there. python3 tools/slimvoice.py OUT 7 14 9 10 38
import json,subprocess,sys,concurrent.futures as cf
S='/home/claude/scifi-rpg/assets/voice/';O=sys.argv[1]+'/';N=[int(x) for x in sys.argv[2:]]
j=json.load(open(S+'index.json'));D={n:open(f'{S}v{n}.mp3','rb').read() for n in N}
def go(k):
    n,a,l=j[k][:3];r=subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-c:a','libmp3lame','-b:a','24k','-ar','24000','-ac','1','-write_xing','0','-id3v2_version','0','-f','mp3','pipe:1'],input=D[n][a:a+l],capture_output=True).stdout
    return k,r if 200<len(r)<l else D[n][a:a+l]
K=sorted((k for k in j if j[k][0] in D),key=lambda k:(j[k][0],j[k][1]))
with cf.ThreadPoolExecutor(3) as ex:R=dict(ex.map(go,K))
for n in N:
    b=bytearray()
    for k in K:
        if j[k][0]==n:rest=j[k][3:];j[k]=[n,len(b),len(R[k])]+rest;b+=R[k]
    open(f'{O}v{n}.mp3','wb').write(b);print(n,len(D[n])>>10,'→',len(b)>>10,'KB')
json.dump(j,open(O+'index.json','w'),separators=(',',':'))

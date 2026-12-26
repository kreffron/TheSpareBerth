# Joins the recorded lines into a few files the game can fetch as it needs them
import json,os,glob
L=json.load(open('lines2.json'));O='/home/claude/scifi-rpg/assets/voice/';os.makedirs(O,exist_ok=True);[os.remove(f) for f in glob.glob(O+'*')]
order=['act1','prologue','road','candle','dock','inari','hearing','favors','more','canteen','deeper','perpetua','perpetua2','perpetua3','perpetua4','perpetua5','play','hearts','ombra','ombra2','ombra3','ombra4','tern','tern2','tern3','tern4','tern5','rest','rest2','rest3','rest4','rest5','extra1','extra2','tern6','rest6','ring','ring2','ring3','chicago','chicago2','ballad','character'];ks=sorted(L,key=lambda k:(order.index(L[k]['f']) if L[k]['f'] in order else 50,L[k]['f']))
ix={};buf=b'';n=0;miss=0;act=None
def flush():
    global buf,n
    if buf:open(f'{O}v{n}.mp3','wb').write(buf);n+=1;buf=b''
for k in ks:
    p=f'out/{k}.mp3'
    if not os.path.exists(p):miss+=1;continue
    b=open(p,'rb').read()
    if len(buf)+len(b)>2400000 or (act and act!=L[k]['f'] and len(buf)>1500000):flush()
    act=L[k]['f'];ix[k]=[n,len(buf),len(b)];buf+=b
flush();json.dump(ix,open(O+'index.json','w'),separators=(',',':'));print(len(ix),'lines',n,'packs, missing',miss)

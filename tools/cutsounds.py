# Cuts the recordings that Kevin chose down to what the game uses.   python3 tools/cutsounds.py UPLOADS
import subprocess,sys,glob,numpy as np
U,A=sys.argv[1],'assets/audio/';SR=44100
def load(i,ch=1):
    f=glob.glob(f'{U}/*{i}__*')[0];return (np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch)).copy()
def cut(a,s,d,fi=.004,fo=.2):
    b=a[int(s*SR):int((s+d)*SR)].copy();n=int(fi*SR);m=min(len(b),int(fo*SR));b[:n]*=np.linspace(0,1,n)[:,None];b[-m:]*=(np.linspace(1,0,m)**1.6)[:,None];return b
def save(n,b,level=-15,kb=72):
    # as loud as a sound of its length ought to be, without going over
    h=2205;e=np.sqrt((b[:len(b)//h*h].reshape(-1,h*b.shape[1])**2).mean(1)) if len(b)>h else np.array([np.sqrt((b**2).mean())]);b=b*min(10**(level/20)/max(1e-6,np.sort(e)[-max(1,len(e)//4):].mean()),.89/max(1e-6,np.abs(b).max()))
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac',str(b.shape[1]),'-i','-','-b:a',f'{kb}k',A+n+'.mp3'],input=b.astype(np.float32).tobytes(),check=True);print(n,round(len(b)/SR,2),'s')
save('steam',cut(load('659956'),17.6,3,.12,1.4));save('train',cut(load('564051',2),9.7,4.3,.6,1.6),kb=96)
save('bigarc',cut(load('536793'),2.3,1.5,.01,.5))
r=load('865298');save('rocks1',cut(r,5.07,1.9,.004,.6));save('rocks2',cut(r,8.58,1.9,.004,.6));save('rocks3',cut(r,18.55,1.8,.004,.6))
save('wave',cut(load('426076',2),13.2,4.6,.9,2.2),kb=96)
p=load('182263');save('ping1',cut(p,4.45,.4,.001,.25));save('ping2',cut(p,12.4,.4,.001,.25));q=load('592960');save('ping3',cut(q,12.72,.45,.001,.3));save('ping4',cut(q,21.09,.45,.001,.3))
# a great weight of metal coming down: the thud first, and then all the bits of it
d=cut(load('413298'),.73,.6,.001,.3);s=cut(load('587443'),10.81,1.9,.002,.7);o=np.zeros((int(2.05*SR),1),np.float32);o[:len(d)]+=d/np.abs(d).max()*.9;k=int(.12*SR);o[k:k+len(s)]+=s/np.abs(s).max()*.75;save('crash',o,-13)
save('icebreak',cut(load('819722'),0,2.7,.004,.9),-14)
# a shield giving out: its own hum, running down
h=load('659967')[int(2.6*SR):int(4.2*SR),0];n=int(.75*SR);sp=np.linspace(1.9,.35,n);at=np.cumsum(sp);b=np.interp(at,np.arange(len(h)),h)[:,None]*np.linspace(1,0,n)[:,None]**.7;z=load('189630');b[:len(z)]+=z/np.abs(z).max()*np.abs(b).max()*1.3;save('shieldpop',b.astype(np.float32),-14)

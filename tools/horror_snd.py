# Sounds for the Candlemas, made from scratch
import numpy as np,subprocess
sr=44100;rng=np.random.default_rng(4)
def lp(x,f):
    a=np.exp(-2*np.pi*f/sr);y=np.empty_like(x);s=0.
    for i,v in enumerate(x): s=(1-a)*v+a*s;y[i]=s
    return y
def verb(x,t=2.2,mix=.5,dark=1800):
    n=int(sr*t);ir=rng.normal(size=n)*np.exp(-np.linspace(0,7,n));ir=lp(ir,dark);ir/=np.sqrt((ir**2).sum());m=len(x)+n;y=np.fft.irfft(np.fft.rfft(x,m)*np.fft.rfft(ir,m),m);out=np.zeros(m);out[:len(x)]+=x*(1-mix);return out+y*mix
def save(n,x,br='80k',peak=.85):
    x=x/np.abs(x).max()*peak;f=(x*32767).astype('<i2');open(f'/tmp/snd/{n}.raw','wb').write(f.tobytes());subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i',f'/tmp/snd/{n}.raw','-b:a',br,f'/home/claude/scifi-rpg/assets/audio/{n}.mp3'],check=True)
def thud(f=62,d=.5):
    t=np.arange(int(sr*d))/sr;return np.sin(2*np.pi*(f*t+18*(1-np.exp(-t*26))/26*3))*np.exp(-t*11)+.35*np.sin(2*np.pi*183*t)*np.exp(-t*20)+.22*np.sin(2*np.pi*411*t+1)*np.exp(-t*26)+lp(rng.normal(size=len(t)),900)*np.exp(-t*60)*1.4
# three. three. three. exactly even
g=.34;x=np.zeros(int(sr*4.1))
for a in range(3):
    for b in range(3): i=int(sr*(a*1.32+b*g));h=thud();x[i:i+len(h)]+=h[:len(x)-i]
save('knocks',verb(x,2.4,.55,1300))
x=np.zeros(int(sr*.9));h=thud(54);x[:len(h)]+=h;save('knock1',verb(x,1.8,.55,1200))
# a breath going the wrong way: swelling hiss through a throat that isn't there, cut dead
d=2.3;t=np.arange(int(sr*d))/sr;n=rng.normal(size=len(t));f1=lp(n,2600)-lp(n,500);f2=lp(n,900)-lp(n,220);env=(t/d)**2.6;gr=.6+.4*np.sign(np.sin(2*np.pi*np.cumsum(17+26*(t/d)**2)/sr));x=(f1*.8+f2*1.8*gr)*env;x[-int(.012*sr):]*=np.linspace(1,0,int(.012*sr));save('rasp',verb(x,1.1,.3,2500))
# joints: a dry run of clicks
x=np.zeros(int(sr*.75));
for k in range(13): i=int(sr*(.02+.05*k+.03*rng.random()));m=int(sr*.012);x[i:i+m]+=rng.normal(size=m)*np.exp(-np.arange(m)/70)*(.4+rng.random())
save('joints',verb(x,.5,.25,5200))
# the shriek: a wet glass sweep, several not quite agreeing
d=1.15;t=np.arange(int(sr*d))/sr;x=np.zeros(len(t))
for k in range(9):
    f0=720*(1+.41*k)*(1+.02*rng.normal());ph=np.cumsum(f0*(1+.55*np.exp(-t*5)-.25*t+.03*np.sin(2*np.pi*(31+k*3)*t)))/sr;x+=np.sin(2*np.pi*ph)*np.exp(-t*(2.2+.3*k))/(1+.35*k)
x=np.tanh(x*1.6)+.5*(lp(rng.normal(size=len(t)),6500)-lp(rng.normal(size=len(t)),2200))*np.exp(-t*4);x*=np.minimum(1,t/.02);save('shriek',verb(x,1.3,.35,4200),peak=.7)
# the ship itself: low beating tones, far metal, something like a choir heard through a wall. Loops.
d=16;N=int(sr*d);t=np.arange(N)/sr;x=np.zeros(N)
for f,a in((36.6875,1),(37.125,.9),(55,.5),(73.4375,.28)): x+=a*np.sin(2*np.pi*round(f*d)/d*t)
for f in(220,233.0625,311.125,329.625): x+=.05*np.sin(2*np.pi*round(f*d)/d*t+2.2*np.sin(2*np.pi*3/d*t))*(.5+.5*np.sin(2*np.pi*2/d*t+f))
w=rng.normal(size=N);S=np.fft.rfft(w);fr=np.fft.rfftfreq(N,1/sr);S*=np.exp(-((np.log(np.maximum(fr,1))-np.log(140))/.7)**2);w=np.fft.irfft(S,N);x+=w/w.std()*.35*(.6+.4*np.sin(2*np.pi*3/d*t));save('wreck',x,'64k')

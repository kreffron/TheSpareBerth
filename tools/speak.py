# Gives every line a voice. Restartable: a line already recorded is left alone.
import json,os,sys,time,subprocess,numpy as np,re
from kokoro_onnx import Kokoro
C=json.load(open('cast.json'));L=json.load(open(sys.argv[1]));O='out';os.makedirs(O,exist_ok=True)
import onnxruntime as rt
so=rt.SessionOptions();so.intra_op_num_threads=int(os.environ.get('T','1'))
k=Kokoro.from_session(rt.InferenceSession('kokoro-v1.0.int8.onnx',so),'voices-v1.0.bin');mem={}
def mix(s):
    if s not in mem:mem[s]=sum(k.get_voice_style(a.split(':')[0])*float((a.split(':')+['1'])[1]) for a in s.split('+'))
    return mem[s]
def band(a,lo,hi,sr):
    S=np.fft.rfft(a);f=np.fft.rfftfreq(len(a),1/sr);S*=1/(1+(lo/np.maximum(f,1))**4)/(1+(f/hi)**4);return np.fft.irfft(S,len(a))
def fx(a,kind,sr):
    r=np.random.default_rng(3)
    if kind=='radio':a=np.tanh(band(a,420,2900,sr)*3.2)*.5;a+=band(r.normal(size=len(a)),500,3500,sr)*.012
    if kind=='mask':a=band(a,170,3300,sr);d=int(.006*sr);a=a+.45*np.r_[np.zeros(d),a[:-d]]
    if kind in('echo','crowd'):
        e=np.convolve(np.abs(a),np.ones(900)/900,'same');b=a.copy()
        for d,g,p in((.031,.55,1),(.058,.35,.985))+(((.09,.6,1.05),(.14,.55,.93),(.19,.5,1.12)) if kind=='crowd' else ()):
            j=np.interp(np.arange(0,len(a)-1,p),np.arange(len(a)),a);j=np.r_[np.zeros(int(d*sr)),j];b[:min(len(b),len(j))]+=g*j[:min(len(b),len(j))]
        a=b+r.normal(size=len(b))*e*.35
    return a
items=sorted(L.items(),key=lambda x:(-1 if x[1]['f']=='candle' else 0));t0=time.time();n=0;sec=0
if os.environ.get('REV'):items=items[::-1]
for key,l in items:
    f=f'{O}/{key}.mp3'
    if os.path.exists(f) or l['w'] not in C:continue
    c=C[l['w']];v,sp,p=c[:3];x=l['t'].replace('’',"'").replace(' / ',', ').replace('*','').replace('‘',"'").replace('“','"').replace('”','"');x=re.sub(r'\bInari\b','Inahri',x)
    try:a,sr=k.create(x,voice=mix(v),speed=min(2,max(.5,sp/p)),lang='en-gb' if v.startswith('b') else 'en-us')
    except Exception as e:print('fail',key,l['w'],e,flush=True);continue
    if p!=1:a=np.interp(np.arange(0,len(a)-1,p),np.arange(len(a)),a)
    if len(c)>3:a=fx(a,c[3],sr)
    rms=np.sqrt(np.mean(a[np.abs(a)>.01]**2)) if (np.abs(a)>.01).any() else 1;a=a/rms*.12;a=np.tanh(a*1.1)/1.1;a=(np.clip(a,-1,1)*32767).astype('<i2')
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-b:a','40k',f+str(os.getpid())+'.tmp.mp3'],input=a.tobytes(),check=True);os.rename(f+str(os.getpid())+'.tmp.mp3',f);n+=1;sec+=len(a)/sr
    if n%25==0:print(n,round(sec),'s of speech in',round(time.time()-t0),flush=True)
print('DONE',n,round(sec),round(time.time()-t0),flush=True)

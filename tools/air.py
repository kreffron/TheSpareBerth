# Room sounds from Freesound recordings (CC0 or CC BY only): cut a stretch, fold the end over the start so that it loops, and even out the loudness.
import subprocess,numpy as np,glob,sys
U='/mnt/user-data/uploads/';O='/home/claude/scifi-rpg/assets/audio/';SR=32000
def load(pat,a,d):
    f=glob.glob(U+pat)[0];r=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(d),'-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,'<f4').copy()
def save(n,x,rms,br='48k'):
    x=x-x.mean();x*=rms/np.sqrt((x**2).mean());x=np.tanh(x*1.05)/1.05;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a',br,O+n+'.mp3'],input=x.astype('<f4').tobytes(),check=True);print(n,round(len(x)/SR,1),'s peak',round(float(abs(x).max()),2))
def loop(n,pat,a,d,rms=.1,fold=3):
    x=load(pat,a,d+fold);k=int(fold*SR);d_=len(x)-k;t=np.linspace(0,np.pi/2,k);x[:k]=x[:k]*np.sin(t)+x[d_:]*np.cos(t);save(n,x[:d_],rms)
def shot(n,pat,a,d,rms=.1,i=.3,o=2):
    x=load(pat,a,d);A,B=int(i*SR),int(o*SR);x[:A]*=np.linspace(0,1,A)**1.5;x[-B:]*=np.linspace(1,0,B)**1.5;save(n,x,rms)
if __name__=='__main__':
    loop('harbor','*254130*',10,36);loop('hall','*451600*',5,38);loop('murmur','*637466*',4,34);loop('cafe','*702710*',20,36);loop('gust','*454373*',10,38);loop('sand','*454213*',10,34);loop('fire','*415201*',3,24);loop('lakeside','*181166*',20,36)
    shot('train','*584938*',0,16,.12,2,4);shot('bells','*636461*',10,18,.1,2.5,5);shot('peal','*629863*',5,14,.1,2,4);shot('hens','*194939*',2,6,.08,.4,1);shot('joy','*428230*',2,7,.1,.5,2)

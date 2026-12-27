# Takes the labels and the trailing silence off every recorded line, without re-encoding anything: python3 tightvoice.py
import json,glob,os,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
A='/home/claude/scifi-rpg/assets/voice/';ix=json.load(open(A+'index.json'));P={n:open(A+f'v{n}.mp3','rb').read() for n in {v[0] for v in ix.values()}}
def tight(b):
    i=0
    if b[:3]==b'ID3':i=10+((b[6]&127)<<21|(b[7]&127)<<14|(b[8]&127)<<7|(b[9]&127))
    F=[]
    while i+4<=len(b) and b[i]==255 and b[i+1]&0xE0==0xE0:
        v=(b[i+1]>>3)&3;br=(b[i+2]>>4);sr=(b[i+2]>>2)&3;pad=(b[i+2]>>1)&1
        rate=[[11025,12000,8000],0,[22050,24000,16000],[44100,48000,32000]][v][sr];kb=([0,8,16,24,32,40,48,56,64,80,96,112,128,144,160] if v!=3 else [0,32,40,48,56,64,80,96,112,128,160,192,224,256,320])[br]
        n=(72 if v!=3 else 144)*kb*1000//rate+pad;F.append(b[i:i+n]);i+=n
    if len(F)<4:return b
    if b'Info' in F[0][:60] or b'Xing' in F[0][:60]:F=F[1:]
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','mp3','-i','-','-f','s16le','-ac','1','-ar','24000','-'],input=b''.join(F),capture_output=True).stdout,np.int16).astype(float);h=len(a)//576
    if h<4:return b''.join(F)
    e=np.sqrt((a[:h*576].reshape(h,576)**2).mean(1));on=np.where(e>40)[0]
    # A decoder runs about a frame behind, so keep three past the last sound
    return b''.join(F[:min(len(F),(on[-1] if len(on) else h)+4)])
def one(k):
    n,s,l=ix[k];return k,tight(P[n][s:s+l])
with ThreadPoolExecutor(4) as x:R=dict(x.map(one,ix))
new={};out={}
for k,(n,s,l) in sorted(ix.items(),key=lambda q:(q[1][0],q[1][1])):
    o=out.setdefault(n,bytearray());new[k]=[n,len(o),len(R[k])];o+=R[k]
before=sum(map(len,P.values()));
for n,o in out.items():open(A+f'v{n}.mp3','wb').write(o)
json.dump(new,open(A+'index.json','w'),separators=(',',':'));print(before/2**20,sum(map(len,out.values()))/2**20)

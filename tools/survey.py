import json,glob,subprocess,sys,re,os
from concurrent.futures import ThreadPoolExecutor
dim=dict((m[0],(int(m[1]),int(m[2]))) for m in re.findall(r"(\w+)\(\w+ (\d+)x(\d+)\)",open('/tmp/dims.txt').read()))
want=sys.argv[1:] or sorted(k for k in dim if os.path.exists(f'/tmp/p_{k}.json'))
def go(k):
    s=json.load(open(f'/tmp/p_{k}.json'));x,y=s.get('x',5),s.get('y',5);w,h=dim[k];yaw=90 if x>w*.6 else -90
    c=f"1:{x},{y},{yaw},9,1.2,.18;0:{w//2},{h//2},0,15,1,.3"
    r=subprocess.run(['timeout','170','node','live.mjs',k,c],stdin=subprocess.DEVNULL,capture_output=True,text=True);return r.stdout.strip()
with ThreadPoolExecutor(2) as e:
    for r in e.map(go,want):print(r,flush=True)

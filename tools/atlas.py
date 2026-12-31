import cairocffi as c,json,math
D=json.load(open('/tmp/maps.json'));D.pop('space',0);TS=1.5
W=[('act1a','The Spare Berth, Kestrel and Inari','#e8a04c',['ship','kestrel','bay','town','under','works','mine','deep','gallery','guard','intake','six','floor','skin','flats','cutter','candle']),
('pp','The Perpetua','#e6c46a',['prom','casino','suites','opera','glass','garden','crew','drive','baggage','ninth','helm']),
('om','Ombra','#8fcf6a',['terrace','moot','eleven','rain','laststep','hollow','lantern','mere','thirteen','choir','seedhouse']),
('tn','Tern','#8fd4f0',['post','strand','skerry','thing','larder','kettle','seabed','mile','hulk','redoubt','farlight','relief']),
('br','Brendan’s Rest','#7fc8a0',['stair','door','cloister','wards','refectory','library','orchard','cells','causeway','stones','plague','undercroft']),
('ac','Secunda','#b9a8f0',['arrivals','long','meadow','spine','residence','lanes','chamber','dark']),
('ch','Chicago','#f08f7a',['pier','loop','union','nave','river','el','tunnel','tower','slips','lungs','dunes'])]
hx=lambda h,a=1:tuple(int(h[i:i+2],16)/255 for i in(1,3,5))+(a,)
def font(x,f,s):x.select_font_face(f);x.set_font_size(s)
CH='Chakra Petch SemiBold';SA='Saira SemiCondensed Medium'
def nice(d):return d['name'][0].upper()+d['name'][1:]
def stat(d):
    m=d['map'];fl=sum(r.count('.')+r.count('^') for r in m);return len(m[0])*TS,len(m)*TS,round(fl*TS*TS)
def plan(x,d,X,Y,t,col,marks=True):
    m=d['map'];H=len(m);w=len(m[0]);g=lambda a,b:m[b][a] if 0<=b<H and 0<=a<w else '#'
    ent=[tuple(map(int,k.split(','))) for k in d['ex']]
    for y in range(H):
        for a in range(w):
            ch=g(a,y);px,py=X+a*t,Y+y*t
            if ch!='#':
                x.set_source_rgba(*(hx('#1d4a5e') if ch=='~' else hx('#cfd8d4')));x.rectangle(px,py,t+.4,t+.4);x.fill()
    # walls: only where there’s a room on the other side
    for y in range(-1,H+1):
        for a in range(-1,w+1):
            if g(a,y)=='#' and any(g(a+i,y+j)!='#' for i in(-1,0,1) for j in(-1,0,1)):
                x.set_source_rgba(*hx(col,.85));x.rectangle(X+a*t,Y+y*t,t+.4,t+.4);x.fill()
    for y in range(H):
        for a in range(w):
            ch=g(a,y);px,py=X+a*t+t/2,Y+y*t+t/2
            if ch=='P':x.new_path();x.set_source_rgba(*hx('#33434a'));x.arc(px,py,t*.42,0,7);x.fill()
            if ch=='o':x.set_source_rgba(*hx('#8b9a98'));x.rectangle(px-t*.36,py-t*.36,t*.72,t*.72);x.fill()
    if not marks:return
    for k in d['pp']:
        a,b=map(int,k.split(','));x.new_path();x.set_source_rgba(*hx('#0d8f86'));x.arc(X+a*t+t/2,Y+b*t+t/2,t*.3,0,7);x.fill()
    for i,(a,b) in enumerate(ent):
        px,py=X+a*t+t/2,Y+b*t+t/2;x.new_path();x.set_source_rgba(*hx('#d23c2a'));x.arc(px,py,t*.78,0,7);x.fill();x.set_source_rgba(1,1,1,1);font(x,CH,t*1.15);s=str(i+1);e=x.text_extents(s);x.move_to(px-e[2]/2-e[0],py+e[3]/2);x.show_text(s)
def wrap(x,s,w):
    L=[''];
    for q in s.split(' '):
        if x.text_extents((L[-1]+' '+q).strip())[2]>w:L.append(q)
        else:L[-1]=(L[-1]+' '+q).strip()
    return L
def bar(x,X,Y,t,col=(1,1,1,1)):
    x.set_source_rgba(*col);x.set_line_width(2.5);L=10/TS*t;x.move_to(X,Y-7);x.line_to(X,Y);x.line_to(X+L,Y);x.line_to(X+L,Y-7);x.stroke();font(x,SA,22);x.move_to(X+L+12,Y+2);x.show_text('10 meters')
def sheet(key,title,col,ids):
    t=13;WI=max(1080,(max(len(D[i]['map'][0]) for i in ids)+3)*t+40);cw=(WI-60)//2;S=c.ImageSurface(c.FORMAT_RGB24,WI,8000);x=c.Context(S);x.set_source_rgba(*hx('#08151b'));x.paint()
    font(x,CH,46);x.set_source_rgba(*hx(col));x.move_to(20,62);x.show_text(title);tot=sum(stat(D[i])[2] for i in ids);font(x,SA,25);x.set_source_rgba(*hx('#a9c0c0'));x.move_to(20,98);x.show_text(f'{len(ids)} areas, {tot:,} square meters of floor');bar(x,WI-240,62,t,hx('#a9c0c0'))
    y=130;Q=list(ids);rows=[]
    while Q:
        a=Q.pop(0)
        if len(D[a]['map'][0])*t>cw:rows.append([a]);continue
        b=next((q for q in Q if len(D[q]['map'][0])*t<=cw),None)
        if b is not None:Q.remove(b);rows.append([a,b])
        else:rows.append([a])
    for r in rows:
        hh=0
        for i,id in enumerate(r):
            d=D[id];X=20+i*(cw+20);m,n,f=stat(d);font(x,CH,27);x.set_source_rgba(1,1,1,1);x.move_to(X,y+26);x.show_text(nice(d));font(x,SA,21);x.set_source_rgba(*hx('#8fb0b0'));x.move_to(X,y+53);x.show_text(f'{m:.0f} × {n:.0f} m, {f:,} m² of floor')
            plan(x,d,X+t,y+66+t,t,col);yy=y+66+(len(d['map'])+2)*t+22;font(x,SA,20);x.set_source_rgba(*hx('#e2b8ae'))
            if d['ex']:
                for l in wrap(x,'  ·  '.join(f'{k+1}: {v}' for k,v in enumerate(d['ex'].values())),cw-10):x.move_to(X,yy);x.show_text(l);yy+=25
            hh=max(hh,yy-y)
        y+=hh+22
    O=c.ImageSurface(c.FORMAT_RGB24,WI,int(y));o=c.Context(O);o.set_source_surface(S);o.paint();O.write_to_png(f'/home/claude/atlas/{key}.png');print(key,int(y),tot)
    return tot
T={k:sheet(k,a,b,i) for k,a,b,i in W}
# everything, at one scale
t=5;WI=1900;S=c.ImageSurface(c.FORMAT_RGB24,WI,4000);x=c.Context(S);x.set_source_rgba(*hx('#08151b'));x.paint();font(x,CH,44);x.set_source_rgba(1,1,1,1);x.move_to(24,60);x.show_text('Every area, at the same scale');bar(x,WI-240,56,t);y=92
for k,a,b,ids in W:
    font(x,CH,26);x.set_source_rgba(*hx(b));x.move_to(24,y+24);x.show_text(f'{a}: {len(ids)} areas, {T[k]:,} m²');y+=36;X=24;h=0
    for i in ids:
        d=D[i];w=(len(d['map'][0])+2)*t
        if X+w>WI-20:X=24;y+=h+10;h=0
        plan(x,d,X+t,y+t,t,b,False);h=max(h,(len(d['map'])+2)*t);X+=w+14
    y+=h+20
O=c.ImageSurface(c.FORMAT_RGB24,WI,int(y));o=c.Context(O);o.set_source_surface(S);o.paint();O.write_to_png('/home/claude/atlas/all.png');print('all',int(y))
miss=set(D)-{i for w in W for i in w[3]};print('not placed',miss)
R=sorted(((stat(D[i])[2],nice(D[i]),k) for k,_,_,ids in W for i in ids),reverse=True);print(R[:5],R[-5:],sum(T.values()),len(R))
json.dump({'T':T},open('/home/claude/atlas/t.json','w'))

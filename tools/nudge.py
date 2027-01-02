# Makes game/nudge.js: how far to move, or how much to shorten, a prop that ran through the one beside it. The finds come from prop_cross.mjs in the preview rig.
#   python3 tools/nudge.py /tmp/cross.json /tmp/maps_grid.json
# A key is “name x y” (tiles, to a tenth); a value is [dx, dy] in tiles, or [dx, dy, how much of its length to keep]. Whatever's tucked too far under a table is pulled out on its own.
import json,sys,re,math
C=json.load(open(sys.argv[1]));G=json.load(open(sys.argv[2]));k=lambda n,x,y:f'{n} {x:.1f} {y:.1f}'
HAND={
 'arrivals':{'g_stove 35.0 23.4':[0,.14]},'baggage':{'q_chest_wood 5.4 7.2':[-.36,0]},'crew':{'u_shelf3 21.0 8.9':[0,0,.62]},'drive':{'u_shelf3 25.4 1.2':[0,0,.001]},'farlight':{'i_sledge 5.0 9.0':[.14,0]},'floor':{'z_rack 46.0 30.9':[0,-.1],'h_arm 46.0 31.2':[0,.34]},
 'hulk':{'sci_fi_pilot_seat 26.0 2.0':[0,-.14]},'intake':{'power_generator 21.0 9.5':[.12,.08]},'kestrel':{'q_bag 40.6 34.0':[-.2,0]},'library':{'r_bench 18.0 10.3':[0,.3],'q_bucket_metal 12.6 6.4':[.08,0]},
 'loop':{'s_bench 34.6 22.6':[-1.25,0],'s_bench 39.4 22.6':[1.25,0],'s_bench 34.6 25.6':[-1.25,0],'s_bench 39.4 25.6':[1.25,0],'s_trash 15.4 17.8':[.41,0],'n_box2 18.9 18.1':[.08,.03]},
 'moot':{'q_bucket_metal 24.4 9.2':[0,-.08]},'orchard':{'q_barrel_apples 48.0 38.0':[0,-.2]},'pier':{'y_crate1 14.2 11.7':[-.32,0]},'plague':{'z_rack 10.6 1.0':[-.28,0]},'prom':{'y_pachira2 46.4 1.3':[.38,0]},'rain':{'power_generator 10.0 7.5':[.07,0]},
 'refectory':{'k_sink 4.4 6.1':[.62,0],'y_barrels 2.2 1.8':[0,.24]},'residence':{'t_bike2 2.2 6.3':[0,.4]},'six':{'u_chest 8.6 1.1':[-.34,0]},'stair':{'q_barrel 5.4 10.4':[.05,.24]},'tower':{'d_couchL 19.4 11.3':[.58,.05]},
 'river':{'s_util2 18.0 11.8':[0,-.2]},'union':{'h_front 43.2 16.3':[0,.45],'k_waiter 27.0 12.1':[.9,0],'u_bags 28.5 31.4':[0,.1]},'wards':{'Wheelchair 18.0 3.0':[0,-.25]},'works':{'q_bucket_metal 34.8 23.9':[-.1,.1]},'town':{'u_box1 36.2 24.7':[-.44,0],'q_shelf_small_bottles 12.0 17.6':[0,.15],'q_crate_wooden 37.2 35.2':[.06,0]}}
# Long things put down one to a tile, and longer than a tile: [name, how much of each to keep]
ROWS={'moot':[('q_bench',.93)],'refectory':[('q_bench',.465)],'town':[('q_table_large',.48)],'redoubt':[('i_tent',.78)],'strand':[('i_rack',.86)]}
SEAT=re.compile(r'chair|stool|^r_bench$');TABLE=re.compile(r'table|k_round');out={p:dict(v) for p,v in HAND.items()}
for p,L in C.items():
    o=out.setdefault(p,{})
    for a,b,n,deep,x,y,h,ax,ay,bx,by in L:
        for s,sx,sy,t,tx,ty in((a,ax,ay,b,bx,by),(b,bx,by,a,ax,ay)):
            if SEAT.search(s) and TABLE.search(t) and k(s,sx,sy) not in o:
                dx,dy=sx-tx,sy-ty;dx,dy=(math.copysign(1,dx),0) if abs(dx)>abs(dy) else (0,math.copysign(1,dy));m=min(.3,deep/1.5+.02);o[k(s,sx,sy)]=[round(dx*m,2),round(dy*m,2)]
        for nm,keep in ROWS.get(p,[]):
            if a==b==nm:
                for x_,y_ in((ax,ay),(bx,by)):o.setdefault(k(nm,x_,y_),[0,0,keep])
bad=0
for p in list(out):
    if not out[p]:del out[p];continue
    for key,v in out[p].items():
        n,x,y=key.rsplit(' ',2);x,y=float(x),float(y);r=lambda q:math.floor(q+.5);g=G.get(p)
        if g and (g[r(y)][r(x)]!='#')and g[min(len(g)-1,max(0,r(y+v[1])))][min(len(g[0])-1,max(0,r(x+v[0])))]=='#':bad+=1;print('into a wall',p,key,v)
open('game/nudge.js','w').write('// Made by tools/nudge.py: props that ran through the one beside them, and how far each is moved (in tiles), or how much of its length is kept\nexport const NUDGE={\n'+',\n'.join(f' {p}:{json.dumps(v,separators=(",",":"))}' for p,v in sorted(out.items()))+'\n};\n')
print(sum(map(len,out.values())),'moved, in',len(out),'places;',bad,'into a wall')

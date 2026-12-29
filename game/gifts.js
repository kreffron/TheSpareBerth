// Stalls, stairs, rovers, machines and statues that Kevin found on Meshy, and where each one stands.
// [piece, x, y, turn, size]. The squares were picked by tools/used.mjs: nobody stands, talks or fights on any of them.
import {DECKS} from '../rules/decks.js';
export const GIFTS={
  town:[["st_blue",19.5,7.5,3.14,1],["st_red",16.5,19.5,-1.57,1],["st_striped",39.5,7.5,1.57,1],["st_striped",26.5,14.5,0,1]],
  loop:[["st_red",68.5,6.5,1.57,1],["st_striped",14.5,17.5,0,1],["st_blue",81.5,4.5,-1.57,1]],
  long:[["st_blue",87.5,10.5,0,1],["st_striped",38.5,21.5,3.14,1],["sc_plain",51,17,0,1]],
  skerry:[["st_fish",62.5,15.5,3.14,1],["st_striped",72.5,20.5,-1.57,1]],
  strand:[["st_fish",3.5,21.5,0,1],["rv_truck",82.5,21.5,1.57,1]],
  flats:[["rg_digger",27.5,21.5,4.71,1],["rg_hauler",69.5,27.5,3.14,1],["rv_dust",67,40.5,4.71,1],["rv_truck",72.5,16.5,4.71,1]],
  mile:[["rv_blue",89,26.5,0,1],["rv_army",71.5,35.5,4.71,1]],
  pier:[["rg_crane",2.5,4.5,3.14,1],["st_red",29.5,2.5,0,1]],
  kestrel:[["rg_crane",7.5,16.5,1.57,1]],
  mine:[["rg_borer",14.5,8.5,4.71,1],["ml_crusher",56,21.5,3.14,1]],
  laststep:[["rv_truck",9.5,9.5,4.71,1]],
  terrace:[["rg_roller",72.5,19.5,0,1],["st_blue",41.5,39.5,0,1]],
  works:[["ml_arm",27.5,30.5,1.57,1],["ml_reactor",28,8.5,1.57,1],["ml_press",54.5,20.5,-1.57,1],["ml_crusher",36,26.5,-1.57,1]],
  lungs:[["ml_reactor",7,14.5,3.14,1],["ml_press",21.5,14.5,3.14,1]],
  intake:[["ml_arm",10.5,1.5,0,1]],
  drive:[["ml_reactor",28.5,7,3.14,1]],
  baggage:[["ml_lathe",25.5,6.5,3.14,1]],
  under:[["ml_press",58.5,6.5,0,1],["st_striped",35.5,18.5,-1.57,1]],
  kettle:[["ml_press",23.5,6.5,1.57,1]],
  skin:[["rv_dust",2.5,28,0,1]],
  garden:[["sc_marble",8,7,0,1]],
  prom:[["sc_urns",13.5,1,0,1],["sc_angel",63,1,0,1]],
  ninth:[["sc_urns",3.5,11,3.14,1],["sc_angel",14,7,0,1]],
  union:[["sc_ceres",46,24,3.14,1],["sc_ceres",33,26,0,1]],
  meadow:[["sc_green",38,29,0,1]],
  door:[["sc_monk",46,19,-1.57,1]],
  cloister:[["sc_monk",3,1,0,1]],
  stones:[["sc_monk",8,1,0,1]],
  undercroft:[["sc_monk",24,7,-1.57,1]],
  nave:[["sc_angel",3,6,1.57,1]],
  river:[["rv_blue",3.5,17,4.71,1],["st_striped",48.5,16.5,0,1]],
  arrivals:[["sc_ceres",13,11,0,1]],
  dunes:[["rv_blue",3,10.5,0,1]],
  redoubt:[["rv_truck",25.5,5.5,4.71,1]],
  gallery:[["rg_borer",37.5,4.5,0,1]],
};
// Scaffolds, lifts, gantries and clocks
const MORE={"prom":[["lmp_clock",44,19,3.14,1]],
  "ninth":[["lmp_clock",18,4,3.14,0.95]],
  "helm":[["lmp_clock",15,10,3.14,0.95]],
  "river":[["lmc_clock",46,19,0,1],["ht_scaf",43.5,2.5,0,1]],
  
  "loop":[["lmc_clock",41,16,0,1],["ht_scaf",55.5,28.5,1.57,1]],
  "flats":[["ht_watch",47.5,9.5,3.14,1],["ht_gantry",27,25.5,0,1],["ht_frame",37.5,44,0,1]],
  "works":[["ht_lift",42,17,-1.57,1],["ht_scaf",33.5,6.5,0,0.8],["ht_gantry",9,19.5,0,1]],
  "town":[["ht_frame",44.5,22,0,1]],
  "gallery":[["ht_frame",28,20.5,1.57,1],["ht_cage",31.5,6.5,0,1]],
  "mine":[["ht_cage",35.5,21.5,3.14,1],["ht_frame",29,29.5,1.57,1]],
  "deep":[["ht_cage",28.5,17.5,0,1]],
  "strand":[["ht_scaf",64.5,32.5,0,1],["ht_gantry",24.5,33,1.57,1]],
  "skin":[["ht_watch",18.5,17.5,0,1]],
  "pier":[["ht_frame",10,16.5,1.57,1]],
  "lungs":[["ht_lift",16,14,3.14,1]],
  "under":[["ht_frame",30,12.5,1.57,1]],
  "drive":[["ht_shaft",17.5,14.5,0,0.75]]};
for(const id in MORE)(GIFTS[id]??=[]).push(...MORE[id]);
for(const id in DECKS){const[x,y,,n]=DECKS[id],s=['deep','skerry','loop'].includes(id)&&id!=='x';(GIFTS[id]??=[]).push([n,x+(s?.28:0),y+(s?0:.28),1.2,.8])}
// Things you can see from anywhere in a place, and steer by. They stand on blocks or beyond the edge, never on the floor.
export const MARKS={
  town:[['lmi_head',32,-7,.4,1]],flats:[['lmi_head',44,-5,.3,1.2],['lmi_maw',46,58,3.14,1.3]],skin:[['lmi_head',34,-6,-.4,1.2]],
  terrace:[['lmo_tower',44,-2,.5,1],['lmo_tank',31,51,2,1]],
  strand:[['lmt_light',80,-12,0,1]],mile:[['lmt_light',98,20,0,1.2]],
  door:[['lmr_cross',31,3,.2,1]],stones:[['lmr_cross',13,-1.6,0,1],['lmr_stele',21,2,-.4,1]],
  meadow:[['lms_dome',40,2.5,0,1]],long:[['lms_ring',64,4,.3,1]],arrivals:[['lms_ring',35,-9,0,1.5]],
  river:[['lmc_spire',8,-22,.5,1.9],['lmc_char',66,-22,1,1.8],['lmc_spire',60,64,2,1.8]],
  pier:[['lmc_harbor',26,-9,.6,1],['lmc_char',-22,30,.4,1],['lmc_spire',52,40,1,1]]};
export const KITS=[['heights','ht_'],['marki','lmi_'],['marko','lmo_'],['markt','lmt_'],['markr','lmr_'],['marks','lms_'],['markc','lmc_'],['markp','lmp_'],['stalls','st_'],['rovers','rv_'],['rigs','rg_'],['mill','ml_'],['statues','sc_']];
// What the steps are made of, by what the platform is made of
const STEPS={steel:'st_rust',deck:'st_wood',stone:'st_stone',conc:'st_conc',field:'st_wood'};
// Every flight in a place: two squares long, as wide as it's wide, and which way is up
export function flights(p){const u=p.map.ups?.base||p.map.ups,n=STEPS[p.stage];if(!u||p.map.ups.soft||!n)return[];const at=(x,y)=>u[y]?.[x]||0,H=u.length,W=u[0].length,done=new Set(),out=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(at(x,y)!==1||done.has(x+','+y))continue;const d=[[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>at(x+a,y+b)===.5&&at(x-a,y-b)===1.5);if(!d)continue;const[a,b]=d,ok=(X,Y)=>at(X,Y)===1&&at(X+a,Y+b)===.5&&at(X-a,Y-b)===1.5;
    const[s,t]=a?[0,1]:[1,0];let k=0;while(ok(x+s*(k+1),y+t*(k+1)))k++;for(let i=0;i<=k;i++)done.add((x+s*i)+','+(y+t*i));out.push({n,x,y,a,b,wide:k+1,s,t})}
  return out}

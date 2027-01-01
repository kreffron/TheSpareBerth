// Choices that belong to the player, not to one saved game
const KEY='spare-berth-settings',got=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})();
export const set={dice:0,follow:true,speed:1,music:.7,fx:.8,voice:0,auto:false,big:false,look:-1,sway:true,hands:true,size:0,eyes:'',calm:false,caps:false,easy:false,film:true,mouse:true,turn:1,minds:true,rising:true,words:false,hum:.5,keys:null,...got};
// The voices are stand-ins, and a good many lines have changed since they were made. They've been taken out until they're redone, and wait in old-voices/ on GitHub
if(!set.hush2){set.voice=0;set.hush2=true;try{localStorage.setItem(KEY,JSON.stringify(set))}catch{}}
if(set.big&&!set.size)set.size=1;
// How big the words are, and which colors: 'safe' never leans on red against green
export const SIZES=['Normal','Large','Larger','Largest'],EYES=[['','Usual'],['safe','Colorblind-safe'],['bold','High contrast']];
const SAFE={0xff3040:0xff9a1f,0xff4a55:0xff9a1f,0xff1212:0xffe23a,0xffb0a0:0xffffff,0x5fd4ee:0x3f9cff,0x58e08a:0x3f9cff,0xff4452:0xff9a1f,0xffb300:0xffd23a,0xff7a2a:0xffd23a};
export const paint=c=>set.eyes==='safe'?SAFE[c]??c:c;
export const dress=()=>{const b=document.body.classList;b.toggle('big',set.size===1);b.toggle('bigger',set.size===2);b.toggle('biggest',set.size===3);b.toggle('safe',set.eyes==='safe');b.toggle('bold',set.eyes==='bold');b.toggle('calm',!!set.calm);b.toggle('easy',!!set.easy)};
export const change=(k,v)=>{set[k]=v;try{localStorage.setItem(KEY,JSON.stringify(set))}catch{}};

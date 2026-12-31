// Who wears what. First the people with names who used to borrow somebody else’s face, and then the drawers that crowds are dressed from.
// [m or f, build, skin 1 to 7, hair, dye, clothes, and anything else]
const SKIN=[0,0xfff2ea,0xf6dccb,0xe4c2a6,0xc8a080,0xa8805f,0x8a6750,0x70503f],INK={black:0x17110f,dark:0x2c1c12,brown:0x5a3820,red:0x9a4a22,sand:0xb08850,fair:0xd8b878,gray:0x8e8a86,white:0xd8d4cc};
const P=(sex,build,skin,hair,dye,wear,o={})=>({sex,build,...(/child|small/.test(build)?{body:'f'}:{}),skin:SKIN[skin],hair,dye:INK[dye],wear:wear.split(' ').map(w=>{const[g,c,p]=w.split(':');return[g,parseInt(c,16),p||'plain']}),...o});
const old={fat:.35,head:1.07},stout={fat:.75},slim={sw:.8,th:.74};
// Too small to be robbed
export const small=k=>/child|small/.test((NAMED[k]||CROWD?.[k]||{}).build||'')||/^(wick|orla|cuddy|pip|tykk|tikk|tilde|lindy|kc\d|red[gb])$/.test(k||'');
export const NAMED={
 // ---- children
 imani:P('f','child',6,'buns','black','tee:e0a030:stripe trousers:5a6a8a shoes:a83a30',{size:1.0}),
 bo:P('f','small',2,'long','sand','shirt:e8dcc0:dots skirt:c86a50 shoes:5a3a28',{size:1.0}),
 kid:P('f','child',4,'long','dark','tee:d85a48 leggings:3a3a4a shoes:e0d8c8'),
 kidc:P('f','child',5,'long','black','shirt:e8e4d8:pin trousers:2a4a8a shoes:c83a30'),
 kidb:P('m','small',2,'parted','red','shirt:6a8a5a:knit shorts:5a4a3a shoes:3a2a20'),
 bootboy:P('m','small',2,'parted','red','shirt:6a8a5a:knit shorts:5a4a3a shoes:3a2a20'),
 nils:P('m','child',1,'short','fair','shirt:b8483a:knit trousers:4a5460:weave boots:4a3426 scarf:e0d0a8'),
 idris:P('m','child',4,'short','black','shirt:e8dcc4 vest:7a4a2c:weave shorts:4a4438 boots:3a2a20'),
 teo:P('m','child',4,'parted','black','tee:4a8a8a trousers:6a5a48 shoes:2c2420'),
 ump:P('f','child',3,'buns','brown','tee:2a4a8a:stripe trousers:e0dccc shoes:2a2a30'),
 benny:P('m','child',5,'short','black','tee:d87a30 trousers:3a4a6a shoes:e8e0d0'),
 pax:P('m','child',3,'parted','dark','shirt:e8ecf0 vest:33476a trousers:2c3a54 shoes:1c1c20'),
 // ---- Act 1 and the liner
 otto:P('m','man',1,'parted','sand','shirt:8a9aa8:knit jacket:4a4034:weave trousers:3c3a36 boots:33261c',{shape:{fat:.2}}),
 mabry:P('f','woman',3,'shortf','gray','shirt:c8c0a8 vest:4a5a4a trousers:4a463e boots:3a2c22',{shape:old}),
 mina:P('f','woman',4,'buns','dark','tee:c8604a trousers:4a5a70 apron:e4dcc8 shoes:2c2420',{shape:{fat:.25}}),
 mags:P('f','woman',3,'shortf','red','shirt:d8b068:plaid trousers:5a4a38 boots:3a281c',{shape:stout}),
 dacre:P('m','man',2,'short','brown','tee:8a8a7a trousers:4a4c44 boots:2c241e',{shape:slim}),
 mirela:P('f','woman',3,'long','black','shirt:7a2438 longskirt:7a2438 belt:c8a050 shoes:1c1416',{shape:slim}),
 kiran:P('m','man',5,'parted','black','shirt:f0ece4:button jacket:2c3450 trousers:2c3450 shoes:18161a',{shape:slim}),
 rafael:P('m','man',4,'parted','gray','shirt:e8e0d0 vest:5a4458:pin trousers:3a3440 shoes:201a18',{beard:true}),
 auberon:P('m','man',1,'parted','white','shirt:f0e8e0 jacket:5a3a5a:pin trousers:3a2c40 shoes:1a1418',{shape:{fat:.9}}),
 harcourt:P('f','woman',1,'buns','white','shirt:c8b0c8 longskirt:8a7090:plaid scarf:f0e8d8 shoes:3a2c34',{shape:old,size:.94}),
 grigor:P('m','man',2,'short','gray','shirt:384a6a:button jacket:26344e trousers:26344e boots:181a20',{beard:true,shape:stout,tuck:1}),
 adeyo:P('m','man',7,'short','gray','shirt:20242c jacket:1c2028 coattail:1c2028 trousers:1c2028 boots:141418 belt:8a6a3a',{shape:{fat:.55,sw:.95},size:1.04}),
 // ---- Ombra
 ama:P('f','woman',6,'buns','black','shirt:d0a048 longskirt:5a3a5a:dots scarf:5a3a5a boots:3a2a24'),
 ibra:P('m','man',5,'short','gray','shirt:d8d0b8 vest:8a6a3a trousers:5a5040 boots:3a2c20',{beard:true,shape:old}),
 gladh:P('m','man',3,'short','white','shirt:c0c8c0:pin vest:6a5a4a:knit trousers:5a5650 shoes:2c2824',{shape:{...old,sw:.8},size:.96}),
 yusuf:P('m','man',5,'short','black','shirt:e8e4d8 jacket:6a5a3c:weave trousers:4a4438 shoes:2c241c',{beard:true}),
 jude:P('m','man',3,'parted','brown','shirt:6a7a5a:plaid trousers:4a4a4c boots:33281e',{shape:slim}),
 serel:P('f','woman',6,'long','white','shirt:4a3a7a longskirt:4a3a7a scarf:d8c070 belt:d8c070 shoes:241c30',{size:1.05,shape:slim}),
 purdy:P('m','man',1,'short','red','shirt:f0ece4 jacket:6a5a44:weave trousers:4a4036 scarf:e8c84a boots:2c2018',{shape:{fat:.85,sw:1.02}}),
 slade:P('m','man',2,'parted','gray','shirt:e8ecf0 jacket:59626c:pin trousers:59626c:pin shoes:141418',{beard:true,shape:{sw:.9}}),
 teach:P('f','woman',5,'long','black','shirt:c8a048:knit skirt:5a4a3a:plaid leggings:2c2830 boots:4a3224'),
 // ---- Tern
 gudrun:P('f','woman',1,'buns','fair','shirt:4a6a8a:knit longskirt:5a4a42:weave apron:d8d0c0 boots:3a2a20',{shape:stout}),
 birk:P('m','man',1,'short','white','shirt:f0ece0:button vest:7a3a2c trousers:3c3e44 boots:2a2420',{beard:true,shape:old,size:1.03}),
 lotte:P('f','woman',2,'long','white','shirt:a8483c:knit longskirt:4a4a56 scarf:e8dcc8 boots:3a2a24',{shape:old,size:.97}),
 siv:P('f','woman',1,'long','fair','shirt:d8d0c0:knit jacket:4a5a6a trousers:3c4048 boots:3a2e24'),
 marit:P('f','woman',2,'shortf','sand','shirt:8a9ab0:knit jacket:3a4c44:weave trousers:3a3c40 boots:2c2620',{size:1.02}),
 ane:P('f','woman',3,'buns','brown','shirt:7a8a6a:knit trousers:4c4640 scarf:b85a3a boots:3a2a20',{shape:slim}),
 sten:P('m','man',2,'parted','sand','tee:d8d4c8 trousers:4a4a50 boots:33281e',{beard:true}),
 eskil:P('m','man',1,null,'white','shirt:4a6a5a:knit jacket:5a4a34:weave trousers:44423e boots:2c241c',{beard:true,brow:0xd8d4cc,shape:{...old,sw:.8},size:.95}),
 hanne:P('f','woman',1,'buns','white','headscarf:8a3a3a:dots shirt:4a4a58:knit longskirt:33343e apron:d8d0c0 boots:2a2220',{shape:{fat:.6,head:1.09},size:.9}),
 edda:P('f','woman',2,null,'white','headscarf:4a6a8a:dots shirt:6a7a8a:knit longskirt:4a5058:weave shoes:2a2624',{shape:{fat:.5,head:1.1},size:.88}),
 osric:P('m','man',2,'parted','red','shirt:d8d0c0 vest:4a6a5a trousers:5a4a3a boots:3a2a1e',{shape:slim}),
 lund2:P('f','woman',2,'buns','gray','shirt:5a6a52:button trousers:44483c apron:6a5a48 boots:2a241e',{shape:stout,size:1.02}),
 // ---- Brendan’s Rest
 sub4:P('f','woman',2,'shortf','white','shirt:e4dccb:button jacket:3d5268:weave trousers:4a4640 scarf:c8a040 boots:2c241e',{shape:{fat:.4,head:1.08},size:.9}),
 nowak4:P('m','man',2,'short','white','shirt:6a86a8:button vest:3c4250 trousers:3a3e48 belt:2a2018 boots:1e1a18',{beard:true,brow:0xe4e0d8,shape:{...old,fat:.35},size:.96}),
 marisol4:P('f','woman',4,'long','dark','shirt:c86a4a:knit jacket:4a4038:weave trousers:3a3c48 boots:2c2018',{shape:slim}),
 buyer4:P('m','man',4,'short','black','shirt:d8ccb0:button jacket:5a5048:weave trousers:44464e boots:2a2220'),
 medic5:P('m','man',5,'short','black','shirt:e8ecee:button trousers:2c3a4c belt:1c1c20 boots:1c1a1a',{shape:{sw:1.04}}),
 luca:P('m','man',2,'parted','gray','shirt:22222a:knit trousers:26262c shoes:161414',{shape:{fat:.9,sw:.95},size:.93}),
 oonagh:P('f','woman',2,null,'red','headscarf:33405c shirt:6a5a48 longskirt:6a5a48:weave apron:e8e0d0 belt:3a2a1c shoes:2c2018',{shape:{fat:.85,sw:1.02},size:1.03}),
 nurseb:P('f','woman',5,null,'black','headscarf:f0ece4 shirt:5a7488 longskirt:5a7488 apron:f0ece4 shoes:2a2624'),
 novice:P('f','woman',4,null,'dark','headscarf:5a4a34 shirt:7a6a50 longskirt:7a6a50:weave belt:4a3a28 shoes:2c2018',{shape:slim,size:.97}),
 nov:P('m','man',3,'short','brown','shirt:7a6a50 tunictail:7a6a50 trousers:5a4e3c belt:3a2c1e shoes:2c2018',{shape:slim,size:.97}),
 donal:P('m','man',1,'short','gray','shirt:e0d8c8:knit jacket:384858 trousers:3c4048 boots:26221e',{beard:true}),
 fitz:P('m','man',2,'parted','red','shirt:384858:knit trousers:4a4438 boots:26221e',{beard:true,shape:{fat:.3}}),
 pilar:P('f','woman',4,'long','black','tee:6a8a8a trousers:5a5a52 belt:3a2a1c boots:33261c',{tuck:1}),
 osei2:P('f','woman',7,null,'black','headscarf:b86a2c:dots shirt:3a5a4a longskirt:3a5a4a:plaid shoes:2a201a',{shape:old,size:.95}),
 dahl:P('m','man',2,'short','white','shirt:c8c0a8 jacket:4a5a48:button trousers:6a5e4c boots:2a241e',{shape:{...old,sw:.86},size:.97}),
 quillon:P('m','man',3,null,'gray','shirt:e8ecec trousers:c8ccd0 shoes:8a7a68',{shape:{sw:.8},size:.96}),
 nurse2:P('f','woman',6,'buns','black','tee:4a8a9a trousers:4a8a9a shoes:e8e8e8'),
 inspector:P('m','man',2,'parted','sand','shirt:f0f0ec:button jacket:8a8a80 trousers:8a8a80 shoes:2a2624',{shape:slim}),
 tavish:P('m','man',2,'parted','brown','shirt:8a7a5a:knit jacket:4a4a3c trousers:4a443a boots:2c241c',{beard:true}),
 dunn:P('f','woman',3,'shortf','brown','shirt:4a5e88:button trousers:33405c belt:181818 boots:181a20',{tuck:1}),
 proctor:P('m','man',5,'short','black','shirt:f0ece0 jacket:26344e coattail:26344e trousers:e4ded0 boots:1c1c22'),
 gosse:P('m','man',1,null,'white','shirt:b0a888:plaid vest:5a5a3a trousers:4c4638 boots:2c241c',{beard:true,brow:0xd8d4cc,shape:{...old,sw:.78},size:.94}),
 // ---- Secunda and Chicago
 frankie:P('f','woman',4,'shortf','dark','tee:c8a048:stripe jacket:4a5a48:weave trousers:3c3e4a boots:4a3426 scarf:a84a38',{shape:slim,size:.98}),
 frankm:P('m','man',4,'short','dark','tee:c8a048:stripe jacket:4a5a48:weave trousers:3c3e4a boots:4a3426 scarf:a84a38',{shape:slim,size:.98,beard:true}),
 hart:P('f','woman',2,'shortf','fair','shirt:f0ece4:dots jacket:9ab0a0:knit skirt:5a6460 leggings:c8a890 shoes:3a3430',{shape:{fat:.35},size:.99}),
 vera:P('f','woman',6,'long','black','shirt:e8dcc8 jacket:8a3a4a skirt:3a3440 leggings:201c24 boots:2c1c1c'),
 bond:P('m','man',2,'parted','brown','shirt:f0ece4 jacket:3a3430 coattail:3a3430 trousers:2c2a2c shoes:161414 scarf:8a3a34',{shape:{fat:.35}}),
 tib:P('m','man',4,'short','gray','shirt:e8e4d8:pin vest:4a6a5a:knit trousers:5a5248 shoes:2a2420',{shape:stout,size:.97}),
 aber:P('m','man',7,'short','white','shirt:f0ece0 vest:6a4a34:weave jacket:5a4a3c trousers:4a4238 shoes:2a1e18',{shape:{...old,sw:.82},size:.97}),
 motor:P('m','man',7,'short','black','shirt:a8c0d8:button trousers:26344e belt:181818 shoes:141418',{shape:{fat:.4},tuck:1}),
 kip:P('m','teen',3,'parted','brown','shirt:b8bcc0 trousers:5a6068 boots:2c2c30'),
 wilf:P('m','teen',2,'parted','sand','shirt:e0d4b0:pin vest:8a4a34:knit trousers:4a4a44 shoes:33281e'),
 gage:P('f','woman',3,'shortf','gray','shirt:f0f0ea jacket:1c2c4c trousers:1c2c4c shoes:101218',{shape:{fat:.3},size:1.01}),
 pruett:P('f','woman',2,'buns','gray','shirt:f0e4dc jacket:7a8a6a:knit skirt:4a4650 leggings:c8a890 shoes:2c2428',{shape:{fat:.55},size:.95}),
 len:P('m','man',4,'short','gray','shirt:4a5a6a:knit trousers:4a443c boots:2a221c',{beard:true,shape:{fat:.1}}),
 dish:P('m','man',2,'short','dark','tee:e8e4dc trousers:3a3a40 apron:c83c30 shoes:1c1a1c',{shape:{fat:1.1,sw:.98},size:1.04}),
 tavern:P('m','man',2,'short','dark','tee:e8e4dc trousers:3a3a40 apron:2f7a4c shoes:1c1a1c',{beard:true,shape:{fat:.5,sw:.92},size:.97}),
 beef:P('f','woman',3,'buns','dark','shirt:b83a30 trousers:33343a apron:f0ece0 shoes:201c1c',{shape:stout}),
 picklec:P('f','woman',2,'shortf','red','tee:6a9a3a trousers:3c4a5a apron:e0dcc8 boots:2c2420',{shape:{sw:1.06,th:1.02,fat:.4},size:1.02}),
 judge:P('f','woman',3,'buns','white','shirt:4a3a4a longskirt:33303a scarf:c8a85a shoes:201a20',{shape:{fat:.55,head:1.09},size:.9}),
 bern:P('f','woman',2,'long','gray','shirt:e8c8cc:dots jacket:6a5a78:knit skirt:4a4458 leggings:b89880 shoes:2c2430',{shape:{fat:.45},size:.94}),
 ketch:P('m','man',2,'parted','black','shirt:3a3a3c jacket:6a5c44 coattail:6a5c44 trousers:2c2c30 shoes:161414 scarf:4a4a4c',{beard:true,size:1.05}),
 cook:null,clerk:null};
for(const k in NAMED)if(!NAMED[k])delete NAMED[k];
// ---- drawers for crowds: tops, bottoms, colors that go together, and how many children come along
const pal=s=>s.split(' '),W={
 town:{n:12,kids:3,tops:['shirt','shirt+vest','shirt+jacket','tee','tee+vest','shirt'],low:['trousers','trousers','longskirt','shorts','trousers'],feet:'boots',c:pal('b8a888 8a9a8a c87a4a 6a7a8a d8c8a0 a84a38 5a7a78 c8a040'),d:pal('5a4a38 4a4a48 6a5a40 3e4654'),pr:['plain','plaid','weave','button','stripe'],hats:['flat',0,0]},
 lin:{n:12,kids:0,tops:['shirt+jacket','shirt','shirt+vest','shirt+jacket'],low:['trousers','longskirt','skirt','trousers'],feet:'shoes',c:pal('f0e8dc 7a2c40 2f5a6a c8a050 5a3a6a 3a5a4a e0b8a8 33405c'),d:pal('26283a 3a2430 33302c 2c3a3a'),pr:['plain','pin','dots','plain','button'],sash:pal('c8a050 e8dcc8 a83a4a')},
 crew:{n:8,kids:0,tops:['shirt','tee','shirt+vest','shirt'],low:['trousers'],feet:'boots',c:pal('4a7a80 5a6a72 c88a3a 3f6068 8a9498'),d:pal('33424a 3c3c40 2c3840'),pr:['plain','button','plain','weave'],apron:.3,hats:['flat',0,0,0]},
 ice:{n:12,kids:3,tops:['shirt+jacket','shirt+vest','shirt+jacket','shirt'],low:['trousers','trousers','longskirt'],feet:'boots',c:pal('b84a38 4a6a8a e0d8c4 5a7a5a c89a40 7a4a5a 8a9ab0'),d:pal('3c4048 4a4034 33383c 4a4650'),pr:['knit','knit','plaid','knit'],sash:pal('c85a3a e0d0a8 3a5a7a'),often:.6,hats:['knit','knit',0]},
 isle:{n:12,kids:2,tops:['shirt','shirt+vest','shirt+jacket','shirt'],low:['trousers','longskirt','trousers','longskirt'],feet:'boots',c:pal('e0d8c4 6a7a5a 8a6a48 4a6070 a87a4a 7a8a90 b0a080'),d:pal('5a4e3c 44483e 6a5a48 3a4048'),pr:['knit','weave','plain','plaid'],apron:.2,sash:pal('8a6a48 c8b890'),scarf:.3,hats:['flat',0,0]},
 ring:{n:12,kids:3,tops:['shirt','tee','shirt+jacket','shirt+vest'],low:['trousers','skirt','trousers','leggings'],feet:'shoes',c:pal('f0ece0 26344e 8aa890 c8a878 a8b8c8 d88a6a e0d8c8'),d:pal('26344e 6a7068 e0d8c8 4a5868'),pr:['plain','pin','plain','stripe']},
 coat:{n:16,kids:4,tops:['shirt+jacket','tee+jacket','shirt','tee','shirt+vest','shirt+jacket+tail'],low:['trousers','trousers','skirt','leggings','shorts','trousers'],feet:'shoes',c:pal('c83c30 2a4a8a e8e0d0 4a6a4a d8903a 5a5a60 7a4a6a 3a7a8a'),d:pal('2c3444 3a3a3c 5a4a3a 4a6088'),pr:['plain','stripe','plaid','knit','pin','dots'],sash:pal('c83c30 2a4a8a d8b050'),hats:['base','flat','knit',0,0,0]}};
export const HATS={},CROWD={};
for(const[w,D]of Object.entries(W)){CROWD[w]=D.n;let z=0;for(const c of w)z=z*31+c.charCodeAt(0);const R=()=>(z=(z*16807+11)%2147483647)/2147483647,of=l=>l[Math.floor(R()*l.length)%l.length];for(let i=0;i<9;i++)R();
  for(let i=1;i<=D.n;i++){const sex=i%2?'f':'m',kid=i>D.n-D.kids,build=kid?(i%3?'child':'small'):sex==='m'?'man':'woman',age=kid?0:R(),skin=1+(i*3+Math.floor(R()*2))%7,dye=age>.82?of(['gray','white']):skin>4?of(['black','black','dark']):of(['dark','brown','sand','red','black','fair']),hair=sex==='f'?of(age>.82?['buns','shortf']:['long','buns','long','shortf']):of(['parted','short','short','parted']);
    let[t,...over]=of(D.tops).split('+'),low=of(D.low);if(sex==='m'&&/skirt/.test(low))low='trousers';if(low==='shorts'&&!kid&&R()<.6)low='trousers';const a=of(D.c),b=of(D.d),wear=[`${t}:${a}:${of(D.pr)}`,`${low}:${low==='longskirt'&&R()<.5?a:b}:${/skirt/.test(low)?of(['plain','plaid','plain','dots']):'plain'}`];
    if(!over.length||over[0]==='vest')over.length&&wear.push('vest:'+of(D.d));else{const j=of(D.d);wear.push(`jacket:${j}:${of(['plain','weave','plain'])}`);if(over[1])wear.push('coattail:'+j)}
    if(low==='skirt')wear.push('leggings:2c2a32');wear.push((D.feet==='boots'||low==='leggings'?'boots:':'shoes:')+of(['2c2018','3a2a20','1c1a1c','4a3426']));if(D.apron&&!kid&&!over.length&&R()<D.apron)wear.push('apron:'+of(['d8d0bc','6a5a48']));if(D.sash&&R()<(D.often||.3))wear.push('scarf:'+of(D.sash));
    const veil=sex==='f'&&!kid&&R()<(D.scarf||.1);if(veil)wear.unshift('headscarf:'+of(pal('8a3a3a 3a5a7a 5a3a6a c08a30 3a6a5a ece4d4 a85a7a'))+':'+of(['plain','dots','plain']));
    const k=w+i;NAMED[k]=P(sex,build,skin,veil?null:hair,dye,wear.join(' '),{size:.96+R()*.08,beard:sex==='m'&&!kid&&R()<.42,tuck:!over.length&&!/skirt/.test(low)&&R()<.35?1:0,mood:R()*.22-.02,shape:{fat:kid?R()*.4:R()**2*.8+(age>.7?.15:0),wide:.95+R()*.1,...(kid?{}:{sw:(sex==='m'?.8:.9)+R()*.1,long:.97+R()*.07})}});
    const h=D.hats&&!veil&&/^(short|shortf|parted)$/.test(hair)&&of(D.hats);if(h){HATS[k]=h;NAMED[k].hair=sex==='f'?'shortf':'short'}}}
export const WHO=Object.fromEntries(Object.entries(NAMED).map(([k,r])=>[k,r.sex]));

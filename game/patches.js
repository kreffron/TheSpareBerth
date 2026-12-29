// A long list of things to draw, cut up by where they stand, so that a big place only draws the part you're looking at.
export const patches=(list,where,size=15)=>{if(list.length<24)return[list];const by=new Map();for(const s of list){const[x,z]=where(s),k=Math.floor(x/size)+','+Math.floor(z/size);by.get(k)?.push(s)||by.set(k,[s])}return[...by.values()]};
const at=m=>[m.elements[12],m.elements[14]];export const byMatrix=s=>at(s.m);
export const bounded=im=>{im.computeBoundingSphere();im.frustumCulled=true;return im};

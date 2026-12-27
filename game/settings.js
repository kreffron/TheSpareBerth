// Choices that belong to the player, not to one saved game
const KEY='spare-berth-settings',got=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})();
export const set={follow:true,speed:1.25,music:.7,fx:.8,voice:.9,auto:false,big:false,look:-1,sway:true,hands:true,...got};
export const change=(k,v)=>{set[k]=v;try{localStorage.setItem(KEY,JSON.stringify(set))}catch{}};

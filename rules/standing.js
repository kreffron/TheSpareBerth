// How the five powers feel about you. It’s kept here by itself, so that any part of the story can ask.
export const of=($,k)=>$.S.standing?.[k]||0,warm=($,k)=>of($,k)>=2,cold=($,k)=>of($,k)<=-2;
const POWERS=['protectorate','dray','oyelaran','meliora','landfall'];
export const best=$=>POWERS.reduce((a,k)=>of($,k)>of($,a)?k:a,'protectorate'),friends=$=>POWERS.filter(k=>warm($,k));
// The Patience was let out before you ever left for Earth
export const home=$=>$.any('oy-taygeta','oy-tables');

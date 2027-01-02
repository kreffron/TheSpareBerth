// The four worlds of the second act pay about the same, all told (2,500 marks with the side stories): as written, Tern paid twice what the liner did.
// Story payments and what's lying about in crates are both evened here, once, where the sum is made, so what you're told is what you get.
export const EVEN={pp:1.5,om:1.35,tn:.72,br:.9};
export function even(S,n){const k=EVEN[S.port];if(!(n>0)||!k||!S.flags.has('act2')||S.flags.has('ac'))return n;const v=n*k;return n>=20?Math.round(v/5)*5:Math.max(1,Math.round(v))}

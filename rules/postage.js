// What you can do about a roll, besides hope.
// Help: on a long shot, if somebody else with you is good at it too, they lend a hand, and you throw two dice and keep the better one.
// Stamps: you get one for answering as the person you are, for a natural 20, and for getting closer to somebody. Put one on a throw that came back, and send it again.
export const MAX=3,LONG=.6;
export const stamps=S=>S.stamps??1;
// Good enough at it to be some use: trained, or near enough
const some=u=>3+(u.level>=5)+(u.level>=9)+(u.level>=13)+(u.level>=17);
export const helper=(o,who,heroes,p)=>p>=LONG||o.creep||o.lock||o.hack?null:[...heroes].filter(h=>h!==who&&h.skill[o.skill]>=some(h)).sort((a,b)=>b.skill[o.skill]-a.skill[o.skill])[0]||null;
// why: a word that’s only worth a stamp once. Returns whether there was room for it
export function earn($,why){const S=$.S,l=S.franked||=[];if(why){if(l.includes(why))return false;l.push(why)}if(stamps(S)>=MAX)return false;S.stamps=stamps(S)+1;$.ui.note?.(`A stamp (${S.stamps} of ${MAX})`);$.ui.tip?.('stamp');return true}
export function spend(S){if(stamps(S)<1)return false;S.stamps=stamps(S)-1;return true}

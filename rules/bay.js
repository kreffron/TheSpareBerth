// The docking bay. . floor  o low cover  P high cover  # wall  ^ raised floor
export const BAY=['......o......o....','..o.....P.....o...','....o......o......','........o......P..','...P..##...o......','.o....##.^^...o...','......##.^^.......','...o......o..P..o.','.....P..o.........','..o.........o..o..','.......o..P.......','....o.......o.....'];
export const HERO_SPOTS=[[1,4],[2,8],[1,7],[0,6]];
const E='enforcer',T='trooper',R='raider',G='gunner',D='drone',W='walker';
// Each list is a Normal budget for its party level.
export const FIGHTS={
  boarders:{name:'Boarding party',note:'Many soldiers, many angles',lists:{3:[E,T,R,R,D],10:[E,T,R,T,D,E,G,T,G],20:[E,T,G,T,G,E,T]},spots:[[15,6],[16,3],[13,1],[14,9],[13,5],[16,8],[17,5],[15,11],[17,1]]},
  walker:{name:'Siege walker',note:'Heavy war machines and their escort',lists:{3:[W,D],10:[W,T,W,T],20:[W,T,W]},spots:[[15,6],[14,2],[16,9],[14,10]]},
};

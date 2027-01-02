// The side stories most worth somebody's time: the ones that belong to one of the crew, or to the heart of a place. About three in ten.
// The journal lists these first and marks them. Nothing else depends on it: every other story is still there to be found.
export const PICKS=new Set(['knock','batch','god','payday','promise','grinder','play',
 'below','stow','charts','wars','debts','letters','under',
 'sister','count','small','forty','sun','house','page','audit',
 'hooks','green','seven','band2','knit','marit','spring',
 'drown','name','bellsq','joke','sit','hol','bigbook',
 'spoken','coats','quintet','shoes',
 'six6','wheel','duck','film']);
export const picked=id=>PICKS.has(id);

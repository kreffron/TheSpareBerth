// What you know about whoever’s in front of you. [what it’s called, about it, what to do about it]
export const BEAST={
  thug:['Dock thug','Somebody’s cousin, hired by the day. He’d rather be at lunch.','Not much armor and no shield. Bullets are fine.'],
  raider:['Hired gun','Has a carbine, and opinions about cover.','Get round the side of the crate. They’re nothing without the crate.'],
  drone:['Security drone','It flies, it shoots, and it’s never once been thanked.','It’s a machine: shock does it double damage.'],
  stalker:['Runner','Low, fast, and all in front. Whatever it used to be for, it’s for this now.','It has to reach you. Don’t stand by yourself.'],
  trooper:['Shield trooper','Trained, paid on time, and wearing a shield that mends itself.','Shock takes the shield off. Keep hitting: a shield only comes back if nobody’s touched it for a turn.'],
  gunner:['Gunner','Carries a gun that was meant to be bolted to something.','Slow. If you make it move, it can’t shoot straight.'],
  enforcer:['Enforcer','They send for this one when they’ve run out of things to say.','Two swings a turn, up close. Pin it, or don’t be there.'],
  rogue:['Adept','Has what Ledger has, and nobody ever told it to be careful.','It hits hard from ten tiles. A bad knock makes it lose its hold on people.'],
  burner:['Burner','A tank, a hose, and a very calm face.','Its flame only goes four tiles, and catches everybody standing together.'],
  turret:['Turret','It isn’t going anywhere. It’s hoping that you will.','It can’t move, and it’s a machine: shock, or a wall between you.'],
  mender:['Mender','A medic, or a nurse, or somebody with a bag. It’s only that it’s *their* bag.','It puts the others back together. Go for it early.'],
  spotter:['Spotter','Lies very still, a long way off, and points at people.','Whoever it marks gets hit harder. Break its line of sight, or run at it.'],
  walker:['Siege walker','Two guns, four legs, and somebody’s signature on the maintenance sheet.','Shock, and plenty of it. When it winds up, get off the red squares, and it’ll be wide open.']};
const ODD=[[/Echo|Voice/,'Nobody’s sure that it’s there. It’s sure that you are.','Keep a light on it. Don’t ask it anything.'],[/Warden|Pruner|Lily|Seed Sentry|Weeder|Gardener|Dry Man/,'It was made to look after something. It’s still looking after it.','It’s a machine, for all that it’s got leaves on.'],[/^Cordon/,'It says that it’s here for your health. It’s said so for sixty years.','A machine under the white coat. Shock.'],[/Cutter|^Masked/,'No badges. Good boots. Somebody’s paying for the boots.','Trained, and shielded. Take them one at a time.'],[/^Continuance|^Meter/,'A man from the office, with a gun that the office gave him.','He’s only brave while there’s somebody senior in the room.'],[/Net Drone|Gaff|Trawler|Crab|Scrubber/,'It’s been doing this job for so long that it’s forgotten there was ever a fish.','Shock. It’s wet already.']];
export const about=u=>{const b=BEAST[u.kind]||['Somebody','You don’t know anything about them.',''],o=ODD.find(q=>q[0].test(u.name));return{kind:b[0],text:o?.[1]||b[1],tip:o?.[2]||b[2]}};

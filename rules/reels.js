// The words in the short films between scenes. What you see is in game/reel.js; here is what’s said, and when each one plays.
// more: where people are standing, for the films that lead straight into a scene or a fight.
export const WORDS={
  open:['The Hyades, 2847. Nineteen worlds, a hundred and fifty-three light-years from Earth.','Every breath on every one of them was made by somebody, and gets paid for.','THE SPARE BERTH','She’s yours. She’s small, and slow, and she carries the mail.'],
  aboard:['There are three people aboard. One of them would rather you didn’t mention it.','One letter in the mail came from Earth, sealed with wax. You keep that one under your mattress.'],
  approach:['Kestrel Waystation. It was built for eighty.'],
  inari:['Inari hangs in front of Amateru like a coal in front of a furnace.'],
  hall:['There are a hundred and ninety people in it.','They’re all looking at the same board.'],
  undock:['Lights down at six.'],
  crates:['Two crates of mail for Inari. You don’t remember packing them.'],
  alarm:[],
  drones:[],
  landing:['Cutter’s Dock. Thirty-one people in a box, and forty minutes of air.'],
  dockin:['Three knocks. Three knocks. Three.','She’s been answering them for an hour, so that they’d know somebody was there.'],
  clamps:['Four clamps close on the hull of the *Spare Berth*, one after another.'],
  morning:['In the morning, the pumps are still going.'],
  raid:['Midnight.'],
  prowl:[],
  sable:['There’s nobody on the dock.','There’s somebody on the dock.'],
  liftoff:['Four clamps let go.'],
  grapple:['There’s something underneath you.'],
  below:['She was built for forty. There are four of you.','Every door’s got a number on it, and a lock on the outside.'],
  both:['There’s a black ship over Inari, with a white one stuck on its back.','The white one’s yours. So’s the black one, now.'],
  named:['It took them a week, two ropes, and all of the white paint on Halfway Station.','THE SPARE BERTH'],
  boarders:[],
  homeward:['They’ve turned the lights up.'],
  // ---------- Act 2: where you arrive, and what you see when you leave ----------
  acttwo:['ACT TWO','The road to Earth is shut.','Earth’s letter came in four parts, by four roads. Three of them are still out there.'],
  perpetua:['The *Perpetua*.','From outside she looks like a chandelier that’s been let go of.','There isn’t a dark window on her.'],
  ombra:['Ombra.','Meliora makes air here, for nine worlds, and sends out the bill.','It hasn’t rained in twenty-six years.'],
  tern:['Tern.','It’s ice, from one side of the sky to the other.','The town’s built out of ships, turned upside down. There’s a lamp in every window that can spare one.'],
  rest:['Brendan’s Rest.','It’s nearly all sea.','Nobody’s ever been turned away here. This year, everybody’s come.'],
  // The big moments, played where they happen
  stumbles:['Everything stops. The lamps, the wheel, the little orchestra.','For the length of a breath the whole floor leans, and four hundred glasses slide an inch to the left.'],
  petals:['The floor goes out from under you, and comes back.','Over your heads, one after another, the great glass petals of the roof start to close.','And then it’s completely dark, and there’s a click.'],
  house:['The Little Opera, full to the ceiling. Eleven hundred seats, and people on the stairs.','It goes quiet for you. They think you’re the first act.'],
  rains:['It’s a drop, first. It lands on the word “bucket.”','Then it’s everywhere, all at once, warm, coming down through a mile of leaves.','Up on the terraces, they’re shouting. You can hear them from here.'],
  lampsout:['And then a window goes dark, across the street.','All the way down the hill, one after the other, they’re putting them out.','And every time one goes out, a door opens.'],
  thedoor:['She gets hold of the hinge. It’s as thick as your body, and somebody’s oiled it every day for sixty years.','It comes out like a cork. She takes the Door off, and she carries it four paces, out into the open.','She plants it in the ground, on its edge, in front of the forty people on the stair.'],
  'left-pp':['The *Perpetua* gets smaller behind you. She’s still got every light on.'],
  'left-om':['Ombra, from above.','You can see the wood from here. It’s bigger than the terraces. It always was.'],
  'left-tn':['Tern, from above.','You can count the lamps.'],
  'left-br':['Brendan’s Rest, from above.','They’re still coming. There isn’t a Door to knock on any more.'],
  // ---------- Act 3 ----------
  secunda:['ACT THREE','Nine days out from Brendan’s Rest.','SECUNDA'],
  parade:['The Long Parade.','It climbs away up the sky at both ends. The far side of the ring hangs overhead, like a line of lamps.'],
  lanes:['The Lane Hall.','Forty-one lanes went out from here. Somebody kept a model of them all.'],
  assembly:['First bell.','THE ASSEMBLY','Three thousand people, and five fleets. They’ve all brought something to shout.'],
  earth:['The lane lets go of you.','That’s Earth.'],
  chicago:['CHICAGO','The pier’s still there.'],
  dunes:['The dunes, at sunset.'],
};
// Go dark, and stay dark while the next place is got ready, because there’s a film waiting on the far side of it
export const hold=$=>$.ui.fx?.('reel',{k:'hold',cap:[]});
// Whatever’s drawing the game shows it. If nothing is, the words still get said
export const reel=($,k,more)=>$.ui.fx?$.ui.fx('reel',{k,cap:WORDS[k],more}):$.say(WORDS[k].map(t=>['',t]));

/* Sample data for the prototype. All people and campus details are fictional. */

const ME = {
  id: 'linda',
  name: 'Linda W.',
  initials: 'LW',
  color: '#1F5E8C',
  campus: 'scottsdale',
  home: 'Building B, Apt 214',
  arrived: 'Moved in 3 weeks ago',
  from: 'Austin, TX',
  pastLife: 'Ran a nonprofit for 22 years',
  pastLifeMore: 'Rode motorcycles cross-country until 55, then 9 years in a motor coach.',
  into: ['Cooking for a crowd', 'National parks', 'Motorcycles', 'Great Lakes', 'Dogs'],
  askMeAbout: [
    ['The hailstorm', 'that totaled our trailer in Texas'],
    ['Our July 4th reunion,', '30 years running'],
    ['Why I won’t sleep', 'in a hotel bed'],
  ],
  places: '38 states · 61 parks',
};

const CAMPUSES = {
  scottsdale: { name: 'Sunrise of Scottsdale', city: 'Scottsdale, AZ' },
  annarbor:   { name: 'Sunrise of Ann Arbor', city: 'Ann Arbor, MI' },
  northville: { name: 'Sunrise of Northville', city: 'Northville, MI' },
  bloomfield: { name: 'Sunrise of Bloomfield Hills', city: 'Bloomfield Hills, MI' },
  lajolla:    { name: 'Sunrise of La Jolla', city: 'La Jolla, CA' },
  roundrock:  { name: 'Sunrise of Round Rock', city: 'Round Rock, TX' },
  austin:     { name: 'Sunrise of Austin', city: 'Austin, TX' },
};

const PEOPLE = {
  ray: {
    name: 'Ray M.', initials: 'RM', color: '#B5651D', campus: 'scottsdale',
    where: '2 doors down', pastLife: 'Retired firefighter, Phoenix',
    from: 'Mesa, AZ', into: ['Motorcycles', 'Classic cars', 'National parks'],
    common: 'You both drove a motor coach and have camped at Yellowstone.',
    askMeAbout: [['Rebuilding', 'a ’67 Mustang'], ['The night we lost power', 'at Yellowstone']],
    circles: ['road', 'garage'],
  },
  joan: {
    name: 'Joan T.', initials: 'JT', color: '#2E7D4F', campus: 'scottsdale',
    where: 'Same floor', pastLife: 'Taught 4th grade for 31 years',
    from: 'Milwaukee, WI', into: ['Quilting', 'Cooking', 'Great Lakes'],
    common: 'You both love cooking and spent summers on the Great Lakes.',
    askMeAbout: [['Her 9-state quilt', ''], ['The summer the cherries froze', 'in Door County']],
    circles: ['supper', 'stitch', 'greatlakes'],
  },
  dolores: {
    name: 'Dolores R.', initials: 'DR', color: '#8E3B5A', campus: 'scottsdale',
    where: 'Building A', pastLife: 'ER nurse for 28 years',
    from: 'San Juan, Puerto Rico', into: ['Cooking', 'Salsa dancing', 'Grandkids'],
    common: 'You both cook for a crowd.',
    askMeAbout: [['Her mother’s recipe cards', 'from 1962'], ['Dancing at the', 'Palladium in New York']],
    circles: ['supper'],
  },
  harold: {
    name: 'Harold K.', initials: 'HK', color: '#4B5D6B', campus: 'scottsdale',
    where: 'Building B', pastLife: 'Machinist for 40 years',
    from: 'Wichita, KS', into: ['Woodworking', 'Classic cars', 'Fishing'],
    common: 'You’re both in Building B.',
    askMeAbout: [['The rocking chairs', 'he made for all 6 grandkids'], ['Korea, 1971', '']],
    circles: ['garage', 'veterans'],
  },
  grace: {
    name: 'Grace L.', initials: 'GL', color: '#6B5BA6', campus: 'scottsdale',
    where: 'Building A', pastLife: 'Pharmacist for 35 years',
    from: 'Oakland, CA', into: ['Mahjong', 'Gardening', 'Walking'],
    common: 'You both walk every morning.',
    askMeAbout: [['The tomato that won', 'the county fair'], ['Learning mahjong', 'from her grandmother']],
    circles: ['mahjong', 'walkers'],
  },
  walt: {
    name: 'Walt & Bev H.', initials: 'WB', color: '#9A6A2F', campus: 'scottsdale',
    where: 'Building C', pastLife: 'Ran a hardware store for 35 years',
    from: 'Tulsa, OK', into: ['Birdwatching', 'Dogs', 'Walking'],
    common: 'You both love dogs.',
    askMeAbout: [['Their beagle,', 'Biscuit'], ['A 35-year-old', 'key-cutting machine']],
    circles: ['walkers', 'dogs'],
  },
  marion: {
    name: 'Marion B.', initials: 'MB', color: '#1F7A80', campus: 'annarbor',
    where: 'Sunrise of Ann Arbor', pastLife: 'Lived 12 years in an Airstream',
    from: 'Traverse City, MI', into: ['Campfires', 'Great Lakes', 'Photography'],
    common: 'You both lived on the road and love the Great Lakes.',
    askMeAbout: [['Every lighthouse', 'on Lake Michigan'], ['Why she finally', 'parked the Airstream']],
    circles: ['road', 'greatlakes'],
  },
  samuel: {
    name: 'Samuel O.', initials: 'SO', color: '#5A6E2E', campus: 'annarbor',
    where: 'Sunrise of Ann Arbor', pastLife: 'Taught music at a university for 30 years',
    from: 'Lagos, Nigeria', into: ['Jazz', 'Great Lakes', 'Chess'],
    common: 'You’re both in Great Lakes People.',
    askMeAbout: [['Playing trumpet', 'with a touring big band'], ['Learning to swim', 'at 60']],
    circles: ['greatlakes', 'jazz'],
  },
  frank: {
    name: 'Frank D.', initials: 'FD', color: '#3D5A80', campus: 'lajolla',
    where: 'Sunrise of La Jolla', pastLife: 'Navy, 24 years',
    from: 'Norfolk, VA', into: ['Sailing', 'History', 'Coffee'],
    common: '',
    askMeAbout: [['Crossing the equator', 'the first time'], ['', '']],
    circles: ['veterans'],
  },
};

/* scope: 'campus' = this campus only, 'all' = across Sunrise.
   photo / cover files live in assets/photos/. Missing files fall back gracefully. */
const CIRCLES = {
  supper: {
    name: 'Supper Club', scope: 'campus', color: '#C2571A', icon: 'pot', cover: 'cover-supper.jpg',
    about: 'We cook for each other. One host, everyone brings a dish and the story behind it.',
    here: 14, across: null, members: ['dolores', 'joan', 'grace'],
    tag: 'Cooking for a crowd',
    gathering: 'g-potluck',
    posts: [
      { by: 'dolores', ago: '2 hours ago', text: 'Making my mother’s arroz con gandules for Thursday. The recipe card is from 1962 and half of it is in pencil.', more: 6,
        photo: 'post-arroz.jpg', alt: 'A pot of yellow rice with pigeon peas next to a worn handwritten recipe card' },
      { by: 'joan', ago: 'Yesterday', text: 'Bringing Door County cherry pie. Ask me about the summer the cherries froze.', more: 4,
        photo: 'post-cherry-pie.jpg', alt: 'A homemade lattice cherry pie on a kitchen counter' },
    ],
  },
  road: {
    name: 'Road Stories', scope: 'all', color: '#1F5E8C', icon: 'compass', cover: 'cover-road.jpg',
    about: 'For anyone who has spent time on the road: RVs, motorcycles, long drives. Trade stories, maps and favorite stops.',
    here: 9, across: { members: 212, campuses: 31 }, members: ['ray', 'marion'],
    tag: 'National parks',
    gathering: 'g-campfire',
    posts: [
      { by: 'marion', ago: '3 hours ago', text: 'Campfire night at Ann Arbor on Saturday, Jan 16. Bring one photo from a place you stumbled upon. I’ll have cocoa.', more: 11,
        photo: 'post-campfire.jpg', alt: 'A fire pit glowing in a courtyard at dusk with mugs of cocoa on a ledge' },
      { by: 'ray', ago: '2 days ago', text: 'Found a tiny diner outside Moab in ’09 that only opened when the owner felt like it. We stayed 11 days waiting for pie.', more: 15,
        photo: 'post-moab-diner.jpg', alt: 'A small roadside diner among red desert rocks, with a motor coach parked out front' },
    ],
  },
  greatlakes: {
    name: 'Great Lakes People', scope: 'all', color: '#1F7A80', icon: 'wave', cover: 'cover-greatlakes.jpg',
    about: 'Grew up on a lake, summered on one, or just miss one. Photos, memories and the occasional fish fry.',
    here: 3, across: { members: 86, campuses: 12 }, members: ['joan', 'marion', 'samuel'],
    tag: 'Great Lakes',
    gathering: null,
    posts: [
      { by: 'samuel', ago: 'This morning', text: 'Ice is coming in on the river behind our campus. Reminds me of the winter I learned to skate, badly, at 41.', more: 7,
        photo: 'post-river-ice.jpg', alt: 'Thin ice forming along a quiet river edged with bare trees on a winter morning' },
    ],
  },
  garage: {
    name: 'Garage Talk', scope: 'campus', color: '#4B5D6B', icon: 'wrench', cover: 'cover-garage.jpg',
    about: 'Cars, engines and anything with a motor. We tinker, we talk, we drink too much coffee.',
    here: 8, across: null, members: ['ray', 'harold'],
    tag: 'Motorcycles',
    gathering: 'g-mustang',
    posts: [
      { by: 'ray', ago: 'Yesterday', text: 'Carburetor’s off the Mustang. Anyone who knows a Holley 4150 by heart, I’ll trade you coffee.', more: 3,
        photo: 'post-mustang.jpg', alt: 'The open engine bay of a red 1967 Mustang with the carburetor removed' },
    ],
  },
  dogs: {
    name: 'Dog People', scope: 'campus', color: '#9A6A2F', icon: 'paw', cover: 'cover-dogs.jpg',
    about: 'Dog owners, former dog owners and anyone who wants a dog to sit with for an afternoon.',
    here: 11, across: null, members: ['walt'],
    tag: 'Dogs',
    gathering: 'g-dogwalk',
    posts: [
      { by: 'walt', ago: '4 hours ago', text: 'Biscuit has decided the courtyard fountain is his. Come say hello at 4.', more: 9,
        photo: 'post-biscuit.jpg', alt: 'A beagle sitting proudly on the edge of a courtyard fountain' },
    ],
  },
  stitch: {
    name: 'Stitch & Chat', scope: 'campus', color: '#2E7D4F', icon: 'spool', cover: null,
    about: 'Quilting, knitting and mending. Bring a project or just come for the conversation.',
    here: 7, across: null, members: ['joan'], tag: 'Quilting', gathering: null,
    posts: [{ by: 'joan', ago: '3 days ago', text: 'Square 9 of the 9-state quilt is done. Michigan, of course.', more: 5,
      photo: 'post-quilt.jpg', alt: 'A hand-stitched quilt square shaped like Michigan, in blues and greens' }],
  },
  walkers: {
    name: 'Morning Walkers', scope: 'campus', color: '#6B5BA6', icon: 'sun', cover: 'cover-walkers.jpg',
    about: 'Every day at 7:30, rain or shine (it’s Arizona, so shine). Meet at the front fountain.',
    here: 16, across: null, members: ['grace', 'walt'], tag: 'Walking', gathering: null,
    posts: [{ by: 'grace', ago: 'Today', text: 'Saw a roadrunner by the east gate. Walt says it was a quail. Walt is wrong.', more: 8 }],
  },
  mahjong: {
    name: 'Mahjong Tuesdays', scope: 'campus', color: '#8E3B5A', icon: 'tile', cover: null,
    about: 'Beginners welcome. Grace will teach you, whether you like it or not.',
    here: 10, across: null, members: ['grace'], tag: 'Games', gathering: null,
    posts: [{ by: 'grace', ago: '2 days ago', text: 'Two new tables this week. We need a fourth for table 3!', more: 2 }],
  },
  veterans: {
    name: 'Veterans Coffee', scope: 'all', color: '#3D5A80', icon: 'flag', cover: null,
    about: 'Veterans and military families across Sunrise. Monthly video coffee, regional meetups twice a year.',
    here: 6, across: { members: 140, campuses: 40 }, members: ['harold', 'frank'], tag: 'Service', gathering: null,
    posts: [{ by: 'frank', ago: '1 week ago', text: 'Spring meetup will be in San Diego. Rooms are held at La Jolla for anyone flying in.', more: 12 }],
  },
  jazz: {
    name: 'Jazz Listening Room', scope: 'all', color: '#5A6E2E', icon: 'music', cover: null,
    about: 'One record a week, listened to together on video, then argued about.',
    here: 2, across: { members: 54, campuses: 15 }, members: ['samuel'], tag: 'Music', gathering: null,
    posts: [{ by: 'samuel', ago: '5 days ago', text: 'This week: Kind of Blue, side one. Bring your strongest opinions.', more: 6 }],
  },
};

const GATHERINGS = {
  'g-potluck': {
    circle: 'supper', title: 'Potluck: dishes from where you grew up',
    day: 'Thursday, Dec 10', mon: 'Dec', dnum: '10', time: '5:30 PM', campus: 'scottsdale',
    place: 'Community kitchen, Building B', host: 'dolores', going: 11, who: ['dolores', 'joan', 'grace'],
  },
  'g-campfire': {
    circle: 'road', title: 'Great Lakes campfire night',
    day: 'Saturday, Jan 16', mon: 'Jan', dnum: '16', time: '6:00 PM', campus: 'annarbor',
    place: 'Courtyard fire pit', host: 'marion', going: 23, who: ['marion', 'samuel', 'ray'],
    note: 'Residents from 6 campuses are coming. Guest suites are held for visitors.',
  },
  'g-mustang': {
    circle: 'garage', title: 'Carburetor day on Ray’s Mustang',
    day: 'Saturday, Dec 12', mon: 'Dec', dnum: '12', time: '10:00 AM', campus: 'scottsdale',
    place: 'Garage, level 1', host: 'ray', going: 6, who: ['ray', 'harold'],
  },
  'g-dogwalk': {
    circle: 'dogs', title: 'Afternoon dog walk',
    day: 'Every day', mon: 'Daily', dnum: '4pm', time: '4:00 PM', campus: 'scottsdale',
    place: 'Courtyard fountain', host: 'walt', going: 8, who: ['walt'],
  },
};

const FAMILY = {
  sarah:   { name: 'Sarah', rel: 'Daughter', pron: 'she', city: 'Ann Arbor, MI', region: 'mi' },
  michael: { name: 'Michael', rel: 'Son', pron: 'he', city: 'Austin, TX', region: 'tx' },
  ruth:    { name: 'Ruth', rel: 'Friend from the road', pron: 'she', city: 'San Diego, CA', region: 'ca' },
};

const STAY_OPTIONS = {
  mi: [
    { campus: 'annarbor', dist: '12 min from Sarah', room: 'Guest suite', photo: 'room-guest-suite.jpg', price: 'Included', note: 'Uses 4 of your 8 guest nights this year' },
    { campus: 'northville', dist: '28 min from Sarah', room: 'RV pad with hookups', photo: 'room-rv-pad.jpg', price: '$35 / night', note: 'For residents who bring their own rig' },
    { campus: 'bloomfield', dist: '45 min from Sarah', room: 'Guest suite', photo: 'room-guest-suite.jpg', price: '$95 / night', note: '' },
  ],
  tx: [
    { campus: 'austin', dist: '15 min from Michael', room: 'Guest suite', photo: 'room-guest-suite.jpg', price: 'Included', note: 'Uses 4 of your 8 guest nights this year' },
    { campus: 'roundrock', dist: '30 min from Michael', room: 'Guest suite', photo: 'room-guest-suite.jpg', price: '$85 / night', note: '' },
  ],
  ca: [
    { campus: 'lajolla', dist: '10 min from Ruth', room: 'Guest suite', photo: 'room-guest-suite.jpg', price: 'Included', note: 'Uses 4 of your 8 guest nights this year' },
  ],
};

const DATE_OPTIONS = [
  { id: 'jan14', label: 'Thu, Jan 14 – Mon, Jan 18', nights: 4 },
  { id: 'jan21', label: 'Thu, Jan 21 – Sun, Jan 24', nights: 3 },
  { id: 'feb11', label: 'Thu, Feb 11 – Mon, Feb 15', nights: 4 },
];

const RIDE_OPTIONS = [
  { id: 'fly', title: 'Sunrise driver + flight', text: 'A Sunrise driver takes you to the airport. Another picks you up when you land.' },
  { id: 'drive', title: 'I’ll drive myself', text: 'Bring your own car or rig. Parking is held for you.' },
  { id: 'none', title: 'I’ll sort it out', text: 'Someone is picking me up, or I have other plans.' },
];

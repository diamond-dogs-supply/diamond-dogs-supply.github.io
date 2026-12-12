// Library content. Coordinates: "dx" is yards from the middle of the field
// (right is +), y is yards from the line of scrimmage (negative = backfield).
// Route tuples are [position label, preset, options]; options are depth,
// length, flip, curve, dash, end, color, order (the read number), or for
// preset 'pts' a list of [x, y] points relative to the start of the route.
// Defender tuples are [label, dx, y, zone preset, zone label, {c:[dx,y], rx, ry}].
//
// Concept diagrams are drawn to the right side. Flip them to the left in the
// library, or mix a right-side piece into one side of a play you are building.
//
// Sources for the concept list and the read orders: the 7v7 pass-concept and
// coverage-beater write-ups on Youth Football Online and the FirstDown PlayBook
// coaches community, plus the standard 1-9 route tree. Depths are tuned for a
// 40 x 35 yard field; presets rescale with the field.

export const CATEGORIES = [
  'Quick game',
  'High-low reads',
  'Crossing routes',
  'Deep shots',
  'Bunch and trips',
  'Backfield and motion',
  'Defensive pieces',
  'Offense',
  'Defense',
];

const C = 'concept';

export const ENTRIES = [
  // ======================= CONCEPTS: quick game =======================
  {
    id: 'c-smash', kind: C, cat: 'Quick game', name: 'Smash (hitch and corner)',
    short: 'A short hitch under a corner route: a high-low read on the flat defender.',
    points: [
      'Read high to low: corner first, then the hitch.',
      'If the flat defender sinks to the hitch, throw the corner. If he sits on the corner, throw the hitch.',
      'The hitch settles at 5-6 yards and turns to the QB. The corner stems 10 and breaks to the pylon.',
    ],
    beats: ['Cover 2', 'Zone'],
    off: '2x2', show: ['H', 'Z'], flipLabels: true,
    routes: [['H', 'corner', { depth: 10, length: 8, order: 1 }], ['Z', 'hitch', { depth: 6, order: 2 }]],
    def: [['G', 14, 5, 'z-flat', 'Flat'], ['B', 8, 12, 'z-half', 'Safety']],
  },
  {
    id: 'c-curl-flat', kind: C, cat: 'Quick game', name: 'Curl-Flat',
    short: 'The outside receiver curls and the slot runs to the flat: two levels on the same defender.',
    points: [
      'Read the curl-flat defender. If he stays under the curl, throw the flat. If he runs to the flat, throw the curl.',
      'Cheat the outside receiver out a yard so the curl has room to turn back inside.',
    ],
    beats: ['Cover 3', 'Zone'],
    off: '2x2', show: ['H', 'Z'], at: { Z: [15.5, 0] }, flipLabels: true,
    routes: [['Z', 'curl', { depth: 10, order: 1 }], ['H', 'flat', { depth: 1, length: 5, order: 2 }]],
    def: [['G', 14, 6, 'z-hook', 'Curl/flat', { c: [13, 7.5], rx: 5, ry: 4 }]],
  },
  {
    id: 'c-snag', kind: C, cat: 'Quick game', name: 'Snag (flat, snag, corner)',
    short: 'Three receivers at three levels on one side: a swing to the flat, a snag at 5 yards, and a corner.',
    points: [
      'Read flat, then snag, then corner.',
      'The snag receiver sits down in the gap between the flat and the deep defender, and turns to the QB.',
      'Two defenders cannot cover three receivers; the one who jumps decides who is open.',
    ],
    beats: ['Cover 3', 'Zone', 'Man'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['F', 'swing', { order: 1 }], ['H', 'hitch', { depth: 5, order: 2 }], ['Z', 'corner', { depth: 8, length: 8, order: 3 }]],
    def: [['G', 14, 5, 'z-flat', 'Flat'], ['B', 8, 12, 'z-half', 'Safety']],
  },
  {
    id: 'c-stick', kind: C, cat: 'Quick game', name: 'Stick (stick, flat, nod)',
    short: 'The slot sits at 5 yards between the hook and flat defenders while the outside receiver threatens deep.',
    points: [
      'Read the defender over the slot. If he widens to the flat, throw the stick. If he stays inside, throw the flat.',
      'The outside receiver runs a go (the nod) to hold the corner deep.',
    ],
    beats: ['Cover 3', 'Zone', 'Man'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['H', 'hitch', { depth: 5, order: 1 }], ['F', 'swing', { order: 2, hot: true }], ['Z', 'go', { depth: 20, order: 3 }]],
    def: [['F', 8, 5, 'z-hook', 'Hook', { c: [8, 7], rx: 4.5, ry: 3.4 }], ['G', 14, 5, 'z-flat', 'Flat']],
  },
  {
    id: 'c-slant-flat', kind: C, cat: 'Quick game', name: 'Slant-Flat',
    short: 'A quick slant with a flat underneath and a go to clear the corner. A catch-and-throw against man.',
    points: [
      'Throw the slant first. If the slot defender sits inside, the flat is the check.',
      'The outside receiver runs a go so the corner cannot help inside.',
    ],
    beats: ['Man', 'Cover 1', 'Cover 3'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['H', 'slant', { depth: 2, length: 5, order: 1 }], ['F', 'flat', { depth: 1, length: 7, order: 2 }], ['Z', 'go', { depth: 20 }]],
  },

  // ======================= CONCEPTS: high-low =======================
  {
    id: 'c-out-flat', kind: C, cat: 'High-low reads', name: 'Out-Flat (high-low on the flat defender)',
    short: 'An out route over a flat route, with a go to hold the corner: a clean two-level read.',
    points: [
      'Watch the flat defender. If he drops to the out, throw the flat. If he jumps the flat, throw the out.',
      'The go route is the clear-out: it pulls the deep defender away from the out.',
    ],
    beats: ['Cover 3', 'Zone'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['H', 'out', { depth: 8, length: 6, order: 1 }], ['F', 'flat', { depth: 1, length: 7, order: 2 }], ['Z', 'go', { depth: 20 }]],
    def: [['G', 14, 5, 'z-flat', 'Flat']],
  },
  {
    id: 'c-drive', kind: C, cat: 'High-low reads', name: 'Drive (dig over a shallow cross)',
    short: 'A deep dig with a shallow cross underneath: a high-low read on the hook defender.',
    points: [
      'If the hook defender sinks to the dig, throw the shallow. If he stays shallow, throw the dig.',
      'The shallow runner crosses at 2 yards and keeps his head up for the ball.',
      'Against man, the crossers are moving in front of the QB and can pick off defenders.',
    ],
    beats: ['Cover 4', 'Man', 'Zone'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['Z', 'dig', { depth: 12, length: 10, order: 1 }], ['H', 'drag', { depth: 2, length: 10, order: 2 }], ['F', 'swing', { order: 3, hot: true }]],
    def: [['E', 0, 5, 'z-hook', 'Hook']],
  },

  // ======================= CONCEPTS: crossing =======================
  {
    id: 'c-mesh', kind: C, cat: 'Crossing routes', name: 'Mesh',
    short: 'Two receivers cross at different depths in the middle while the outsiders run deep and a back wheels.',
    points: [
      'Read wheel first, then the deeper cross, then the shallow cross.',
      'Cross at different depths and keep your heads up; do not run into each other or into a defender.',
      'The outside receivers must clear the corners so nobody can drop into the crossers.',
    ],
    beats: ['Man', 'Cover 2'],
    off: '2x2', show: ['X', 'Y', 'H', 'Z', 'F'],
    routes: [
      ['F', 'wheel', { order: 1 }], ['H', 'drag', { depth: 6, length: 14, order: 2 }], ['Y', 'drag', { depth: 2, length: 14, order: 3 }],
      ['X', 'go', { depth: 20 }], ['Z', 'go', { depth: 20 }],
    ],
  },

  // ======================= CONCEPTS: deep shots =======================
  {
    id: 'c-four-verts', kind: C, cat: 'Deep shots', name: 'Four Verticals',
    short: 'Everyone goes deep. The seams attack the middle of the field and the outsiders stretch the sidelines.',
    points: [
      'Read the safety. If he stays in the middle, throw outside. If he goes outside, throw the seam.',
      'Seams run straight up their lane and split the safeties. Outside receivers take the corners deep.',
      'The back is the hot outlet underneath if the rusher gets home.',
    ],
    beats: ['Cover 3', 'Cover 2', 'Man'],
    off: '2x2', show: ['X', 'Y', 'H', 'Z', 'F'],
    routes: [
      ['H', 'seam', { depth: 17, order: 1 }], ['Y', 'seam', { depth: 17, order: 2 }], ['Z', 'go', { depth: 22, order: 3 }], ['X', 'go', { depth: 22, order: 4 }],
      ['F', 'swing', { order: 5, hot: true }],
    ],
  },
  {
    id: 'c-flood', kind: C, cat: 'Deep shots', name: 'Flood (corner, out, flat)',
    short: 'Three receivers in three levels on one side overload the two defenders who must cover them.',
    points: [
      'Read high to low: corner, then out, then the flat.',
      'The deep third defender takes the corner; the flat defender takes the flat; the out is usually open between them.',
      'Cheat the splits in a yard to give the out room.',
    ],
    beats: ['Cover 3', 'Zone'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['Z', 'corner', { depth: 8, length: 8, order: 1 }], ['H', 'out', { depth: 6, length: 6, order: 2 }], ['F', 'swing', { order: 3, hot: true }]],
    def: [['C', 11, 11, 'z-third', 'Deep 1/3'], ['G', 14, 5, 'z-flat', 'Flat']],
  },
  {
    id: 'c-scissors', kind: C, cat: 'Deep shots', name: 'Scissors (post-corner)',
    short: 'A post and a corner cross each other behind a single safety, with a swing to hold the flat.',
    points: [
      'Read the safety. If he sits on the post, throw the corner. If he takes the corner, throw the post.',
      'The swing holds the flat defender so he cannot carry the corner.',
      'Stagger the breaks so the post crosses in front of the corner, not into him.',
    ],
    beats: ['Cover 2', 'Zone'],
    off: '2x2', show: ['H', 'Z', 'F'], flipLabels: true,
    routes: [['H', 'corner', { depth: 8, length: 8, order: 1 }], ['Z', 'post', { depth: 12, length: 8, order: 2 }], ['F', 'swing', { order: 3, hot: true }]],
    def: [['B', 8, 12, 'z-half', 'Safety'], ['G', 14, 5, 'z-flat', 'Flat']],
  },

  // ======================= CONCEPTS: bunch and trips =======================
  {
    id: 'c-bunch-layers', kind: C, cat: 'Bunch and trips', name: 'Bunch layers (flat, out, corner)',
    short: 'Three receivers start close together and break away at three depths. Bunch alignments free them from the press.',
    points: [
      'Read deep to shallow: corner, out, flat.',
      'The back receiver releases up the lane behind the front man; nobody crosses the front man\'s path.',
      'Great against man: the defenders have to fight through the traffic.',
    ],
    beats: ['Man', 'Zone', 'Cover 3'],
    off: 'bunch-r', show: ['Y', 'H', 'Z'], flipLabels: false,
    routes: [['Z', 'corner', { depth: 11, length: 7, order: 1 }], ['Y', 'out', { depth: 6, length: 6, order: 2 }], ['H', 'flat', { depth: 1, length: 6, order: 3 }]],
    def: [['C', 11, 11, 'z-third', 'Deep 1/3'], ['G', 14, 5, 'z-flat', 'Flat']],
  },
  {
    id: 'c-post-wheel', kind: C, cat: 'Bunch and trips', name: 'Bunch post-wheel-slant',
    short: 'From a bunch, the outside man wheels, the front man runs a post and the back man runs a trail slant.',
    points: [
      'The wheel is often open if the defender turns his hips with the post. Read wheel, then post, then slant.',
      'The slant trails behind the others, underneath the zone.',
      'Run the wheel and post a few times, then call the post-slant to punish defenders who start to turn and run.',
    ],
    beats: ['Man', 'Cover 3'],
    off: 'bunch-r', show: ['Y', 'H', 'Z'],
    routes: [['H', 'wheel', { depth: 18, length: 7, order: 1 }], ['Y', 'post', { depth: 10, length: 8, order: 2 }], ['Z', 'slant', { depth: 2, length: 5, order: 3 }]],
  },
  {
    id: 'c-trips-flood', kind: C, cat: 'Bunch and trips', name: 'Trips flood with seam',
    short: 'Three receivers to one side: a seam to hold the middle, a corner and an out.',
    points: [
      'The seam keeps the safety in the middle so he cannot rotate to the corner.',
      'Read corner, then out. The out is the safe, high-percentage throw.',
    ],
    beats: ['Cover 3', 'Zone'],
    off: 'trips-r', show: ['Y', 'H', 'Z'],
    routes: [['Z', 'corner', { depth: 9, length: 8, order: 1 }], ['H', 'out', { depth: 6, length: 6, order: 2 }], ['Y', 'seam', { depth: 16 }]],
    def: [['C', 11, 11, 'z-third', 'Deep 1/3'], ['G', 14, 5, 'z-flat', 'Flat']],
  },

  // ======================= CONCEPTS: backfield and motion =======================
  {
    id: 'c-bubble', kind: C, cat: 'Backfield and motion', name: 'Bubble screen',
    short: 'The slot catches a quick pass behind the line with a deep route pulling the corner away.',
    points: [
      'A one-step throw. The slot receiver turns up the sideline right away.',
      'The outside receiver runs a go so the corner has to respect the deep ball.',
      'Check your league: some do not allow downfield screening, so the go route is the legal way to clear the corner.',
    ],
    beats: ['Cover 3', 'Zone', 'Blitz'],
    off: '2x2', show: ['H', 'Z'], flipLabels: true,
    routes: [['H', 'pts', { pts: [[2, -1.5], [6, -1]], order: 1 }], ['Z', 'go', { depth: 20, order: 2 }]],
    def: [['G', 14, 5, 'z-flat', 'Flat']],
  },
  {
    id: 'c-jet', kind: C, cat: 'Backfield and motion', name: 'Jet sweep motion',
    short: 'A receiver motions across before the snap and runs the sweep route around the edge.',
    points: [
      'The motion (dashed) is before the snap; the sweep route (solid) starts where the motion ends.',
      'Check your league rules on handoffs and laterals before you install it.',
      'Run it a few times, then throw the deep route off the same look.',
    ],
    beats: ['Zone', 'Cover 3'],
    off: '2x2', show: ['Q', 'Y'], flipLabels: false,
    routes: [
      ['Y', 'pts', { kind: 'motion', pts: [[3, -3], [7, -4], [10, -4]], end: 'arrow' }],
      ['Y', 'pts', { pts: [[3, 0], [9, 1], [13, 4]], order: 1 }],
    ],
  },

  // ======================= CONCEPTS: defensive pieces =======================
  {
    id: 'd-thirds', kind: C, cat: 'Defensive pieces', name: 'Three deep thirds',
    short: 'Three defenders split the deep field into thirds: Cover 3.',
    points: ['The two outside defenders cover the sideline thirds and the middle defender covers the middle third.', 'They keep everything in front of them and run with anything vertical.'],
    beats: ['Cover 3'],
    defForm: 'cover3', defShow: ['A', 'B', 'C'], cov: 'cover3',
  },
  {
    id: 'd-halves', kind: C, cat: 'Defensive pieces', name: 'Two deep halves',
    short: 'Two safeties split the deep field into halves: Cover 2.',
    points: ['Each safety is responsible for his half of the field from the hash to the sideline.', 'The weak spot is the deep middle between them and the corner area.'],
    beats: ['Cover 2'],
    defForm: 'cover2', defShow: ['A', 'B'], cov: 'cover2',
  },
  {
    id: 'd-quarters', kind: C, cat: 'Defensive pieces', name: 'Four deep quarters',
    short: 'Four defenders each take a quarter of the deep field: Cover 4.',
    points: ['Good against deep throws. Weak underneath, since only three defenders are left for the short zones.', 'The quarters defenders play man on a receiver who comes into their zone.'],
    beats: ['Cover 4'],
    defForm: 'cover4', defShow: ['A', 'B', 'C', 'D'], cov: 'cover4',
  },
  {
    id: 'd-under', kind: C, cat: 'Defensive pieces', name: 'Underneath zones (hooks and flats)',
    short: 'Four underneath defenders: two hooks in the middle and two flats on the sidelines.',
    points: ['The flat defenders squat on routes to the sideline. The hook defenders sink to dig and curl routes.', 'These fit under three deep defenders in Cover 3.'],
    beats: ['Cover 3'],
    defForm: 'cover3', defShow: ['D', 'E', 'F', 'G'], cov: 'cover3',
  },
  {
    id: 'd-rusher', kind: C, cat: 'Defensive pieces', name: 'Rusher and QB spy',
    short: 'One defender rushes the passer. Another drops into the middle to watch the quarterback.',
    points: ['Check the rush rules: many leagues allow one rusher from 5 to 7 yards, after a count.', 'The spy takes away the QB run and breaks on short crossing routes.'],
    beats: ['Blitz'],
    off: '2x2', show: ['Q', 'C'],
    def: [['G', 0, 7, null], ['E', 0, 4, 'z-hook', 'Spy', { c: [0, 4.5], rx: 3.5, ry: 3 }]],
    droutes: [['G', 'pts', { pts: [[0, -11.5]], end: 'arrow' }]],
  },

  // ======================= DIAMOND DAWGS PLAYBOOK: offense =======================
  {
    id: 'p-01', num: 1, kind: 'play', cat: 'Offense', name: 'Smash',
    short: 'Quick high-low on the right. Hitch and corner, with the backside clearing and a safe throw underneath.',
    points: [
      'Formation 2x2. Right side: H corner (1), Z hitch (2).',
      'Backside: Y hitch (3) is the quick throw, X runs a comeback at 12 to hold the corner. F swings out of the backfield (4).',
      'Q reads the flat defender: sinks, throw the corner; squats on the corner, hit the hitch.',
    ],
    beats: ['Cover 2', 'Zone'],
    off: '2x2',
    routes: [
      ['H', 'corner', { depth: 10, length: 8, order: 1 }], ['Z', 'hitch', { depth: 6, order: 2 }], ['Y', 'hitch', { depth: 5, order: 3 }],
      ['X', 'comeback', { depth: 12, length: 3 }], ['F', 'swing', { order: 4, hot: true }],
    ],
  },
  {
    id: 'p-02', num: 2, kind: 'play', cat: 'Offense', name: 'Four Dawgs',
    short: 'Empty formation, everyone vertical. The shot play. Five receivers stretch the field.',
    points: [
      'Formation empty. X and Z go, Y and H run the seams, F sits at 5 yards as the outlet.',
      'Read the safety: stays in the middle, throw outside; runs outside, throw the seam. Hit F if the rusher comes.',
      'Needs a QB who can throw 25 yards on time.',
    ],
    beats: ['Cover 3', 'Cover 2', 'Man'],
    off: 'empty',
    routes: [
      ['H', 'seam', { depth: 17, order: 1 }], ['Y', 'seam', { depth: 17, order: 2 }], ['Z', 'go', { depth: 22, order: 3 }], ['X', 'go', { depth: 22, order: 4 }],
      ['F', 'hitch', { depth: 5, order: 5 }],
    ],
  },
  {
    id: 'p-03', num: 3, kind: 'play', cat: 'Offense', name: 'Mesh',
    short: 'Two crossers in the middle at different depths, a wheel to the right, and both outsiders going deep.',
    points: [
      'Formation 2x2. Y drags at 2 yards, H crosses at 6. F wheels to the right.',
      'Read wheel (1), deep cross (2), shallow cross (3). The crossers keep their heads up and do not collide.',
      'X and Z must clear the corners or the cross gets jammed.',
    ],
    beats: ['Man', 'Cover 2'],
    off: '2x2',
    routes: [
      ['F', 'wheel', { order: 1 }], ['H', 'drag', { depth: 6, length: 14, order: 2 }], ['Y', 'drag', { depth: 2, length: 14, order: 3 }],
      ['X', 'go', { depth: 20 }], ['Z', 'go', { depth: 20 }],
    ],
  },
  {
    id: 'p-04', num: 4, kind: 'play', cat: 'Offense', name: 'Flood',
    short: 'Trips right. Corner, out and flat overload the right side; a seam holds the safety.',
    points: [
      'Formation trips right. Z corner (1), H out (2), Y seam. F swings left as the hot throw (4).',
      'Backside X runs a slant (3) as a man-beater.',
      'Cheat the receivers in a yard so the out has room. Read high to low.',
    ],
    beats: ['Cover 3', 'Zone'],
    off: 'trips-r',
    routes: [
      ['Z', 'corner', { depth: 9, length: 8, order: 1 }], ['H', 'out', { depth: 6, length: 6, order: 2 }], ['Y', 'seam', { depth: 16 }],
      ['X', 'slant', { depth: 2, length: 5, order: 3 }], ['F', 'swing', { order: 4, hot: true }],
    ],
  },
  {
    id: 'p-05', num: 5, kind: 'play', cat: 'Offense', name: 'Scissors',
    short: 'Post and corner cross on the right to put one safety in a bind. A cross underneath adds a hot answer.',
    points: [
      'Formation 2x2. H corner (1), Z post (2), F swing (3).',
      'Backside Y drags across at 2 yards, X goes deep to hold the corner.',
      'The safety decides: on the post, throw the corner; on the corner, throw the post.',
    ],
    beats: ['Cover 2', 'Zone'],
    off: '2x2',
    routes: [
      ['H', 'corner', { depth: 8, length: 8, order: 1 }], ['Z', 'post', { depth: 12, length: 8, order: 2 }], ['F', 'swing', { order: 3, hot: true }],
      ['Y', 'drag', { depth: 2, length: 10 }], ['X', 'go', { depth: 20 }],
    ],
  },
  {
    id: 'p-06', num: 6, kind: 'play', cat: 'Offense', name: 'Snag',
    short: 'Three levels on the right: swing, snag, corner. Backside slant as the man-beater.',
    points: [
      'Formation 2x2. Read F swing (1), H snag at 5 (2), Z corner (3).',
      'Backside Y slants (4); X runs a post to hold the safety.',
      'H settles in the open space and turns to the QB.',
    ],
    beats: ['Cover 3', 'Zone', 'Man'],
    off: '2x2',
    routes: [
      ['F', 'swing', { order: 1 }], ['H', 'hitch', { depth: 5, order: 2 }], ['Z', 'corner', { depth: 8, length: 8, order: 3 }],
      ['Y', 'slant', { depth: 2, length: 5, order: 4 }], ['X', 'post', { depth: 10, length: 8 }],
    ],
  },
  {
    id: 'p-07', num: 7, kind: 'play', cat: 'Offense', name: 'Red zone fade-slant',
    short: 'Red zone and 2-point play: a back-corner fade and a flat on the right, double slants on the left. Everything is inside 8 yards.',
    points: [
      'Formation 2x2. Z fades to the back corner (1), H runs a short out at 3 yards into the flat (2).',
      'Left side double slants: Y slants at 1 yard (3), X slants at 2 (4). F swings out to the left as the hot throw (5).',
      'Against man, throw the fade to Z and let him go get it. Against zone, the flat and the slants get open: take the first one that is open.',
      'Short field: the first read is decided in two steps, so Q should throw on time.',
    ],
    beats: ['Man', 'Cover 3', 'Zone'],
    off: '2x2',
    routes: [
      ['Z', 'fade', { depth: 7, length: 4, order: 1 }], ['H', 'out', { depth: 3, length: 4, order: 2 }],
      ['Y', 'slant', { depth: 1, length: 4, order: 3 }], ['X', 'slant', { depth: 2, length: 5, order: 4 }],
      ['F', 'swing', { length: 6, flip: true, order: 5, hot: true }],
    ],
  },
  {
    id: 'p-08', num: 8, kind: 'play', cat: 'Offense', name: 'Stick',
    short: 'A quick stick at 5 yards, a swing and a short out. Everything is inside 10 yards: a fast, safe call for a short yardage down.',
    points: [
      'Formation 2x2. H stick at 5 (1), F swing (2), Z out at 9 (3).',
      'Backside X curls at 8 (4) and Y hitches at 5. Nothing goes past 10 yards.',
      'Throw the stick if the defender widens; throw the swing if he sits inside.',
    ],
    beats: ['Cover 3', 'Zone', 'Man'],
    off: '2x2',
    routes: [
      ['H', 'hitch', { depth: 5, order: 1 }], ['F', 'swing', { order: 2, hot: true }], ['Z', 'out', { depth: 9, length: 6, order: 3 }],
      ['X', 'curl', { depth: 8, order: 4 }], ['Y', 'hitch', { depth: 5 }],
    ],
  },
  {
    id: 'p-09', num: 9, kind: 'play', cat: 'Offense', name: 'Bunch layers',
    short: 'Bunch right. Three receivers peel off at three depths; a post backside and a check-down.',
    points: [
      'Formation bunch right. Z corner (1), Y out (2), H flat (3).',
      'Backside: X post (4) and F swing left (5).',
      'Great against man: the defenders fight through the traffic. The back man releases behind the front man.',
    ],
    beats: ['Man', 'Zone', 'Cover 3'],
    off: 'bunch-r',
    routes: [
      ['Z', 'corner', { depth: 11, length: 7, order: 1 }], ['Y', 'out', { depth: 6, length: 6, order: 2 }], ['H', 'flat', { depth: 1, length: 6, order: 3 }],
      ['X', 'post', { depth: 10, length: 8, order: 4 }], ['F', 'swing', { order: 5, hot: true }],
    ],
  },
  {
    id: 'p-10', num: 10, kind: 'play', cat: 'Offense', name: 'Post-wheel',
    short: 'Bunch left. The outside man wheels, the front man runs a post and the back man a trail slant.',
    points: [
      'Formation bunch left. H wheel (1), Y post (2), Z slant (3). X runs a sluggo (slant and go) on the other side as the shot.',
      'F is the check-down on the swing.',
      'Run it, then show the same look and call something different.',
    ],
    beats: ['Man', 'Cover 3'],
    off: 'bunch-l',
    routes: [
      ['H', 'wheel', { depth: 18, length: 7, order: 1 }], ['Y', 'post', { depth: 10, length: 8, order: 2 }], ['Z', 'slant', { depth: 2, length: 5, order: 3 }],
      ['X', 'sluggo', { depth: 2, length: 14 }], ['F', 'swing', { order: 4, hot: true }],
    ],
  },
  {
    id: 'p-11', num: 11, kind: 'play', cat: 'Offense', name: 'Bubble',
    short: 'A quick bubble screen to the slot with a go to clear the corner and a slant backside.',
    points: [
      'Formation 2x2. H bubble (1), Z go (2), Y slant (3), X curl at 8 to keep the backside corner honest.',
      'F stays home as the safety valve.',
      'A one-step throw. Good against a defense sitting back, and against blitzes.',
    ],
    beats: ['Cover 3', 'Zone', 'Blitz'],
    off: '2x2',
    routes: [
      ['H', 'pts', { pts: [[2, -1.5], [6, -1]], order: 1 }], ['Z', 'go', { depth: 20, order: 2 }],
      ['Y', 'slant', { depth: 2, length: 5, order: 3 }], ['X', 'curl', { depth: 8 }],
    ],
  },
  {
    id: 'p-12', num: 12, kind: 'play', cat: 'Offense', name: 'Jet sweep',
    short: 'Y motions across and takes a handoff or lateral around the right edge while the others go deep. Check your league rules.',
    points: [
      'Formation 2x2 with F off to the left. Y motions (dashed) to the QB, then runs the sweep.',
      'X, H and Z all run vertical to clear space on the edge.',
      'Needs handoffs or laterals to be legal in your league. A great change-up after Smash.',
    ],
    beats: ['Zone', 'Cover 3'],
    off: '2x2', at: { F: [-9, -5] },
    routes: [
      ['Y', 'pts', { kind: 'motion', pts: [[3, -3], [7, -4], [10, -4]], end: 'arrow' }],
      ['Y', 'pts', { pts: [[3, 0], [9, 1], [13, 4]], order: 1 }],
      ['X', 'go', { depth: 20 }], ['H', 'seam', { depth: 16 }], ['Z', 'go', { depth: 20 }],
    ],
  },

  // ======================= DIAMOND DAWGS PLAYBOOK: defense =======================
  {
    id: 'p-d1', num: 1, kind: 'defense', cat: 'Defense', name: 'Bulldog · Cover 3',
    short: 'Three deep thirds, flats on both sides and a hook. F plays the second hook for a 5 count, then rushes.',
    points: [
      'Call BULLDOG. Rusher: F, from the middle, on the 5 count.',
      'A, B and C take the deep thirds. D and G sit in the flats. E takes the middle hook.',
      'F starts in the other hook spot and takes any shallow cross for the 5 count, then rushes the QB (Rush 5).',
      'After the rush the middle is covered by E only, so E must stay in the middle of the hook area.',
      'Weak spots: the seams between the thirds, and a quick throw behind F once he leaves.',
    ],
    beats: ['Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -11, 11, 'z-third'], ['B', 0, 13, 'z-third'], ['C', 11, 11, 'z-third'],
      ['D', -12.5, 5, 'z-flat'], ['G', 12.5, 5, 'z-flat'],
      ['E', -4.5, 5, 'z-hook', 'Hook', { c: [0, 8.5], rx: 6.5 }],
      ['F', 4.5, 5],
    ],
    droutes: [['F', 'pts', { pts: [[-1.5, -4], [-4.5, -8.5]], end: 'arrow', label: 'Rush 5' }]],
  },
  {
    id: 'p-d2', num: 2, kind: 'defense', cat: 'Defense', name: 'Mastiff · Cover 2',
    short: 'Two deep halves, two flats and two hooks. F covers the middle for a 5 count, then rushes.',
    points: [
      'Call MASTIFF. Rusher: F, from the middle, on the 5 count.',
      'A and B each take a deep half. C and G sit in the flats. D and E split the hooks.',
      'F starts in the middle hook spot, takes any shallow cross for the 5 count, then rushes (Rush 5).',
      'D and E close in toward the middle once F leaves.',
      'Weak spots: the deep middle between the halves, and the corner route against one safety.',
    ],
    beats: ['Cover 2', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -8, 12, 'z-half'], ['B', 8, 12, 'z-half'],
      ['C', -14, 5, 'z-flat'], ['G', 14, 5, 'z-flat'],
      ['D', -6, 5, 'z-hook', 'Hook', { c: [-5.5, 8.5], rx: 6 }],
      ['E', 6, 5, 'z-hook', 'Hook', { c: [5.5, 8.5], rx: 6 }],
      ['F', 0, 5],
    ],
    droutes: [['F', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow', label: 'Rush 5' }]],
  },
  {
    id: 'p-d3', num: 3, kind: 'defense', cat: 'Defense', name: 'Rottweiler · Quarters',
    short: 'Four deep quarters and two flats. F plays the hook for a 5 count, then rushes. A shot-stopper for deep routes.',
    points: [
      'Call ROTTWEILER. Rusher: F, from the middle, on the 5 count.',
      'A, B, C and D take a quarter each. E and G cover the flats.',
      'F starts in the middle hook spot, then rushes on the 5 count (Rush 5).',
      'If a receiver comes into a deep defender\'s zone, he plays him man to man.',
      'Weak spots: the short middle and crossing routes (Mesh, Drive).',
    ],
    beats: ['Cover 4', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -13, 11, 'z-quarter'], ['B', -4.5, 12, 'z-quarter'], ['C', 4.5, 12, 'z-quarter'], ['D', 13, 11, 'z-quarter'],
      ['E', -8, 5, 'z-flat'], ['G', 8, 5, 'z-flat'],
      ['F', 0, 5],
    ],
    droutes: [['F', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow', label: 'Rush 5' }]],
  },
  {
    id: 'p-d4', num: 4, kind: 'defense', cat: 'Defense', name: 'Doberman · Man free',
    short: 'Five defenders play man, F plays deep middle and G rushes after a 5 count.',
    points: [
      'Call DOBERMAN. Rusher: G, from the short middle, on the 5 count.',
      'A on X, B on Y, C on the back, D on H, E on Z. F is the free safety, deep middle.',
      'G starts as a robber in the short middle, takes any shallow cross for the 5 count, then rushes.',
      'The man defenders stay on their man the whole play; if the man crosses, switch with the next defender.',
      'Weak spots: rubs and crossers, and a QB who runs once the rush is picked.',
    ],
    beats: ['Man', 'Blitz'],
    off: '2x2', defForm: 'man',
    freeSafety: true,
    droutes: [['G', 'pts', { pts: [[0, -11.5]], end: 'arrow', label: 'Rush 5' }]],
  },
  {
    id: 'p-d5', num: 5, kind: 'defense', cat: 'Defense', name: 'Wolfhound · 2 edge rush',
    short: 'Three deep thirds and two hooks. Both flat defenders rush off the edges on the 5 count.',
    points: [
      'Call WOLFHOUND. Rushers: D and G, both edges, on the 5 count.',
      'A, B and C take the deep thirds. E and F take the hooks.',
      'D and G start in the flats, give the offense that look, and both rush on the 5 count (Rush 5).',
      'Rush outside in: take the QB\'s throwing side first and do not let him roll out.',
      'Weak spots: the flats are open after the rush, so quick outs and swings are the throw. E and F must break out to them.',
    ],
    beats: ['Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -11, 11, 'z-third'], ['B', 0, 13, 'z-third'], ['C', 11, 11, 'z-third'],
      ['E', -4.5, 5, 'z-hook'], ['F', 4.5, 5, 'z-hook'],
      ['D', -12.5, 5], ['G', 12.5, 5],
    ],
    droutes: [
      ['D', 'pts', { pts: [[5, -5], [10.5, -8.5]], end: 'arrow', label: 'Rush 5' }],
      ['G', 'pts', { pts: [[-5, -5], [-10.5, -8.5]], end: 'arrow', label: 'Rush 5' }],
    ],
  },
  {
    id: 'p-d6', num: 6, kind: 'defense', cat: 'Defense', name: 'Akita · push + mirror',
    short: 'Two deep halves and three hooks. Both flat defenders rush on the 5 count: one pushes, one mirrors.',
    points: [
      'Call AKITA. Rushers: G pushes, C mirrors, on the 5 count.',
      'A and B take the deep halves. D, E and F share the hooks.',
      'G (QB\'s throwing side) is the push rusher: attack the QB and force him left.',
      'C is the mirror rusher: stay level with the QB, stay wide and do not let him run, then close in.',
      'Weak spots: the flats are empty after the rush. D and F break out for the quick out.',
    ],
    beats: ['Cover 2', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -8, 12, 'z-half'], ['B', 8, 12, 'z-half'],
      ['D', -6, 5, 'z-hook', 'Hook', { c: [-6.5, 8.5], rx: 5.5 }],
      ['E', 0, 5, 'z-hook', 'Hook', { c: [0, 8.5], rx: 5 }],
      ['F', 6, 5, 'z-hook', 'Hook', { c: [6.5, 8.5], rx: 5.5 }],
      ['C', -14, 5], ['G', 14, 5],
    ],
    droutes: [
      ['C', 'pts', { pts: [[2, -3], [7, -6], [12.5, -9]], end: 'arrow', label: 'Mirror' }],
      ['G', 'pts', { pts: [[-6, -5.5], [-12.5, -9]], end: 'arrow', label: 'Push' }],
    ],
  },
  {
    id: 'p-d7', num: 7, kind: 'defense', cat: 'Defense', name: 'Pitbull · Man peel',
    short: 'Four defenders play man, F is the free safety. G rushes and C rushes but peels off to cover the back.',
    points: [
      'Call PITBULL. Rushers: G, and C who peels onto the back.',
      'A on X, B on Y, D on H, E on Z. F is the free safety, deep middle.',
      'G starts as a robber and rushes on the 5 count.',
      'C starts over the back and rushes outside him. If the back runs a route, C peels off and covers him.',
      'Weak spots: crossers and rubs, and the deep middle if the free safety gets pulled.',
    ],
    beats: ['Man', 'Blitz'],
    off: '2x2', defForm: 'man',
    freeSafety: true,
    droutes: [
      ['G', 'pts', { pts: [[0, -11.5]], end: 'arrow', label: 'Rush 5' }],
      ['C', 'pts', { pts: [[1, -5], [-1.5, -8.5]], end: 'arrow', label: 'Peel' }],
    ],
  },
  {
    id: 'p-d8', num: 8, kind: 'defense', cat: 'Defense', name: 'Coyote · Disguise',
    short: 'Looks like Cover 2 before the snap. F backs up into the deep middle and G rushes on the 5 count.',
    points: [
      'Call COYOTE. Looks like Cover 2, plays Cover 3. Rusher: G, on the 5 count.',
      'A and B start deep like Cover 2, then take the outside thirds. F starts shallow and backs up into the deep middle third.',
      'C is the flat, D and E take the hooks. G starts in the flat on his side and rushes on the 5 count (Rush 5).',
      'Do not move until the ball is snapped. The QB reads two deep and may throw into the seam.',
      'Weak spots: F must time the snap. If he is late the middle is open.',
    ],
    beats: ['Cover 2', 'Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['A', -8, 12, 'z-third', 'Deep 1/3', { c: [-11, 15], rx: 6.3 }],
      ['B', 8, 12, 'z-third', 'Deep 1/3', { c: [11, 15], rx: 6.3 }],
      ['F', 0, 8, 'z-third', 'Deep 1/3', { c: [0, 15], rx: 4.6 }],
      ['C', -14, 5, 'z-flat'],
      ['D', -5, 5, 'z-hook'], ['E', 5, 5, 'z-hook'],
      ['G', 14, 5],
    ],
    droutes: [['G', 'pts', { pts: [[-3, -5], [-9, -9]], end: 'arrow', label: 'Rush 5' }]],
  },
  {
    id: 'p-d9', num: 9, kind: 'defense', cat: 'Defense', name: 'Shepherd · Goal line',
    short: 'Four short lanes across the field, two low defenders for the crossers, and a rusher on the 5 count. Built for the last 5 to 10 yards.',
    points: [
      'Call SHEPHERD. Rusher: G, from the middle, on the 5 count.',
      'A, B, C and D each own a lane across the field, about 6 yards deep. Do not chase a receiver out of your lane; pass him on.',
      'E and F sit low in the middle, at 2 yards. They take every drag and cross that comes through the middle, from the LOS to the lane line.',
      'The crosser rule: when a receiver leaves your lane, say "Cross!", let him go and sit on the next receiver who enters. Never follow a crosser across two lanes.',
      'G is the rusher: starts in the middle, then rushes on the 5 count.',
      'Weak spots: a receiver standing still in the seam between two lanes, and the back corner of the end zone. A and D must stay inside the pylon.',
    ],
    beats: ['Zone', 'Blitz'],
    field: { width: 40, length: 20, backfield: 9 },
    off: '2x2',
    def: [
      ['A', -15, 6, 'z-flat', 'Lane', { c: [-15, 6], rx: 5, ry: 2.2 }],
      ['B', -5, 6, 'z-flat', 'Lane', { c: [-5, 6], rx: 5, ry: 2.2 }],
      ['C', 5, 6, 'z-flat', 'Lane', { c: [5, 6], rx: 5, ry: 2.2 }],
      ['D', 15, 6, 'z-flat', 'Lane', { c: [15, 6], rx: 5, ry: 2.2 }],
      ['E', -4.5, 2, 'z-flat', 'Low', { c: [-4.5, 2], rx: 4.5, ry: 1.5 }],
      ['F', 4.5, 2, 'z-flat', 'Low', { c: [4.5, 2], rx: 4.5, ry: 1.5 }],
      ['G', 0, 4],
    ],
    droutes: [['G', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow', label: 'Rush 5' }]],
  },
];

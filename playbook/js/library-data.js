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
    defForm: 'cover3', defShow: ['L', 'S', 'R'], cov: 'cover3',
  },
  {
    id: 'd-halves', kind: C, cat: 'Defensive pieces', name: 'Two deep halves',
    short: 'Two safeties split the deep field into halves: Cover 2.',
    points: ['Each safety is responsible for his half of the field from the hash to the sideline.', 'The weak spot is the deep middle between them and the corner area.'],
    beats: ['Cover 2'],
    defForm: 'cover2', defShow: ['S', 'N'], cov: 'cover2',
  },
  {
    id: 'd-quarters', kind: C, cat: 'Defensive pieces', name: 'Four deep quarters',
    short: 'Four defenders each take a quarter of the deep field: Cover 4.',
    points: ['Good against deep throws. Weak underneath, since only three defenders are left for the short zones.', 'The quarters defenders play man on a receiver who comes into their zone.'],
    beats: ['Cover 4'],
    defForm: 'cover4', defShow: ['L', 'S', 'N', 'R'], cov: 'cover4',
  },
  {
    id: 'd-under', kind: C, cat: 'Defensive pieces', name: 'Underneath zones (hooks and flats)',
    short: 'Four underneath defenders: two hooks in the middle and two flats on the sidelines.',
    points: ['The flat defenders squat on routes to the sideline. The hook defenders sink to dig and curl routes.', 'These fit under three deep defenders in Cover 3.'],
    beats: ['Cover 3'],
    defForm: 'cover3', defShow: ['W', 'M', 'V', 'N'], cov: 'cover3',
  },
  {
    id: 'd-rusher', kind: C, cat: 'Defensive pieces', name: 'Rusher and QB spy',
    short: 'V (viper) rushes the passer. M (Mike) drops into the middle to watch the quarterback.',
    points: ['Check the rush rules: many leagues allow one rusher from 5 to 7 yards, after a count.', 'The spy takes away the QB run and breaks on short crossing routes.'],
    beats: ['Blitz'],
    off: '2x2', show: ['Q', 'C'],
    def: [['V', 0, 7, null], ['M', 0, 4, 'z-hook', 'Spy', { c: [0, 4.5], rx: 3.5, ry: 3 }]],
    droutes: [['V', 'pts', { pts: [[0, -11.5]], end: 'arrow' }]],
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
    id: 'p-02', num: 2, kind: 'play', cat: 'Offense', name: 'Hook and ladder',
    short: 'X runs a 10 yard in and catches over the middle, then pitches back to H, who is dragging underneath. Needs a league that allows a lateral past the line.',
    points: [
      '1. X runs up 10 yards and breaks in. Q throws to him over the middle (the long dashed line is the pass).',
      '2. H runs a drag at 6 yards from right to left, a step behind X. X pitches back to him (the short dashed line) and H keeps running to the left.',
      '3. The defenders close on X, so H catches the pitch at full speed with space on the left.',
      'Y and Z run go routes to pull the safeties deep. F stays home.',
    ],
    beats: ['Cover 3', 'Zone', 'Cover 2'],
    off: '2x2',
    routes: [
      ['X', 'pts', { pts: [[0, 10.5], [11, 10.5], [12.4, 6.7]], pitch: 2, order: 1 }],
      ['H', 'pts', { pts: [[0, 3], [-3.5, 7.7], [-16.5, 7.7]], curve: true, order: 2 }],
      ['Q', 'pts', { pts: [[-5.5, 15.5]], dash: true }],
      ['Y', 'go', { depth: 17 }], ['Z', 'go', { depth: 17 }],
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
    id: 'p-08', num: 8, kind: 'play', cat: 'Offense', name: 'Dawg swing',
    short: 'A quick throw to F in the left flat. X goes deep to take the corner away, Y runs a corner route over the flat as the second read.',
    points: [
      'Formation 2x2 with F lined up to the left of Q. Q takes the snap and throws to F as soon as he turns at the line. It is a one-step throw.',
      'F swings left to the flat (read 1). X runs a go to pull the corner deep, so F catches with room to run.',
      'If the flat defender jumps F, Y is behind him on the corner route at 8 yards (read 2). Z and H hold the right side safeties.',
      'Good against man, Cover 3 and blitzes. Q should not wait: if F is covered, throw it to Y or check it down.',
    ],
    beats: ['Cover 3', 'Man', 'Blitz'],
    off: '2x2', at: { F: [-3, -5] },
    routes: [
      ['F', 'swing', { order: 1 }],
      ['Y', 'corner', { depth: 8, length: 6, order: 2 }],
      ['X', 'go', { depth: 20 }],
      ['H', 'seam', { depth: 14 }], ['Z', 'go', { depth: 20 }],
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
    id: 'p-11', num: 11, kind: 'play', cat: 'Offense', name: 'Philly dawg',
    short: 'Direct snap to F, F hands to X on the end around, and X throws deep to Q, who slips out wide on the right outside Z.',
    points: [
      '1. Trips left: X, H and Y. Z is alone in the slot on the right. Q is in shotgun with F on his right.',
      '2. The snap goes directly to F (the short dashed line from C), not to Q.',
      '3. F swings to the left behind Q. X runs the end around behind F, takes the handoff from him behind the line, and throws a forward pass from behind the line.',
      '4. Q slips out to the right and runs up the sideline outside Z. The long dashed line is the throw.',
      '5. Z runs a slant to pull the underneath defenders in. Y runs deep up the middle and H runs a hitch on the left.',
      'Check that your league allows a snap to a back and Q catching after a handoff.',
    ],
    beats: ['Cover 3', 'Zone', 'Cover 2'],
    off: '2x2', at: { H: [-11, -1], Z: [7, -1] },
    routes: [
      ['C', 'pts', { pts: [[3, -4.5]], dash: true }],
      ['F', 'pts', { pts: [[-2, -2], [-6, -2.5], [-9, -2]] }],
      ['X', 'pts', { pts: [[3, -5], [7, -9.5], [9.5, -9.5], [27, 14]], pitch: 3 }],
      ['Q', 'pts', { pts: [[2.5, 2], [10, 2.5], [14, 8], [13, 19]] }],
      ['Z', 'slant', { depth: 3, length: 4 }],
      ['Y', 'go', { depth: 17 }], ['H', 'hitch', { depth: 6 }],
    ],
  },
  {
    id: 'p-12', num: 12, kind: 'play', cat: 'Offense', name: 'Ridge force',
    short: 'Four-man pattern. Y hitches quick on the left, X runs a 15 yard comeback, H runs a deep post and Z runs a double move.',
    points: [
      'Formation 2x2. Look left first: Y is the quick hitch at 5 yards, then X on the 15 yard comeback to the left sideline.',
      'H runs up 10 and breaks hard to the middle at about 20 yards. Z runs up 10, slants in, then breaks back out and up.',
      'The post and the double move hold the safeties, so the comeback and the hitch come open on the left.',
    ],
    beats: ['Cover 3', 'Cover 2', 'Zone'],
    off: '2x2',
    routes: [
      ['Y', 'hitch', { depth: 5, order: 1 }],
      ['X', 'pts', { pts: [[0, 15], [-3.5, 12]], order: 2 }],
      ['H', 'pts', { pts: [[0, 10], [-10, 20]], order: 3 }],
      ['Z', 'pts', { pts: [[0, 10], [-5, 15], [1.4, 23]], order: 4 }],
    ],
  },

  // ======================= DIAMOND DAWGS PLAYBOOK: defense =======================
  {
    id: 'p-d1', num: 1, kind: 'defense', cat: 'Defense', name: '3 Bulldog',
    short: 'Three deep thirds, flats on both sides and a hook. V plays the second hook for a 5 count, then rushes.',
    points: [
      'Call 3 BULLDOG. Rusher: V, from the middle, on the 5 count.',
      'L, S and R take the deep thirds. W, M and N are tight hook defenders in the middle. The flats are given up on purpose.',
      'V starts between M and N and takes any shallow cross for the 5 count, then rushes the QB .',
      'Bend, do not break: anything thrown to the flat is tackled by W, N or the thirds coming up. Nothing gets in behind us or through the middle.',
      'Weak spots: the seams between the thirds, and short throws to the sideline.',
    ],
    beats: ['Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['L', -11, 11, 'z-third'], ['S', 0, 13, 'z-third'], ['R', 11, 11, 'z-third'],
      ['W', -9, 5, 'z-hook', 'Hook', { c: [-8.5, 8.5], rx: 5 }],
      ['M', -3, 5, 'z-hook', 'Hook', { c: [0, 8.5], rx: 4.5 }],
      ['N', 9, 5, 'z-hook', 'Hook', { c: [8.5, 8.5], rx: 5 }],
      ['V', 3, 5],
    ],
    droutes: [['V', 'pts', { pts: [[-3, -4], [-3, -8.5]], end: 'arrow' }]],
  },
  {
    id: 'p-d10', num: 10, kind: 'defense', cat: 'Defense', name: '3 Bulldog · Trips',
    short: 'Cover 3 against five receivers: three on the right, two on the left, F in the slot. N takes the trips flat, V holds the far hook for the 5 count.',
    points: [
      'Everyone starts close to the line (3 to 5 yards off) and drops into his zone on the snap, as the arrows show. That lets you show a blitz look and cuts off the quick throw.',
      'Call 3 BULLDOG TRIPS (or just \'3 Bulldog\' when the offense shows 3x2 with F in the slot). V rushes on the 5 count.',
      'L, S and R take the deep thirds. R is over Z. S shades a step toward trips.',
      'N slides out from the hook to the flat on the trips side. M plays the right hook, W the left hook over Y.',
      'V starts on the far side, between W and M, and takes any crosser for the 5 count before he rushes. That closes the gap on the far side.',
      'Crossers: M takes the first one, then hands him to V or W. Nobody follows him across the field.',
      'Weak spots: the sideline between R and S, and the left flat (X and Y have only L and W close).',
    ],
    beats: ['Trips', 'Cover 3'],
    off: 'empty',
    def: [
      ['L', -11, 4.5, 'z-third', null, { c: [-12, 14] }], ['S', 2, 5, 'z-third', null, { c: [1, 15] }], ['R', 12, 4.5, 'z-third', null, { c: [12, 14] }],
      ['W', -6, 2.5, 'z-hook', 'Hook', { c: [-6, 8.5], rx: 4.5 }],
      ['M', 4, 2.5, 'z-hook', 'Hook', { c: [5, 8.5], rx: 4.5 }],
      ['N', 10, 2.5, 'z-flat', 'Flat', { c: [10, 3.5], rx: 3.5 }],
      ['V', -1, 2.5],
    ],
    droutes: [
      ['L', 'pts', { pts: [[-1, 7.5]], end: 'arrow' }], ['S', 'pts', { pts: [[-1, 8]], end: 'arrow' }], ['R', 'pts', { pts: [[0, 7.5]], end: 'arrow' }],
      ['W', 'pts', { pts: [[0, 4.5]], end: 'arrow' }], ['M', 'pts', { pts: [[1, 4.5]], end: 'arrow' }],
      ['V', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow' }],
    ],
  },
  {
    id: 'p-d8', num: 2, kind: 'defense', cat: 'Defense', name: '3 Coyote · Disguise',
    short: 'Looks like Cover 2 before the snap. S backs up into the deep middle and V rushes on the 5 count.',
    points: [
      'Call 3 COYOTE. Looks like Cover 2, plays Cover 3. Rusher: V, on the 5 count.',
      'L and R start deep like Cover 2, then take the outside thirds. S starts shallow and backs up into the deep middle third.',
      'W, M and N are tight hooks in the middle. The flats are given up. V starts in the flat on his side and rushes on the 5 count .',
      'Do not move until the ball is snapped. The QB reads two deep and may throw into the seam.',
      'Weak spots: S must time the snap. If he is late the middle is open.',
    ],
    beats: ['Cover 2', 'Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['L', -8, 12, 'z-third', 'Deep 1/3', { c: [-11, 15], rx: 6.3 }],
      ['R', 8, 12, 'z-third', 'Deep 1/3', { c: [11, 15], rx: 6.3 }],
      ['S', 0, 8, 'z-third', 'Deep 1/3', { c: [0, 15], rx: 4.6 }],
      ['W', -8, 5, 'z-hook', 'Hook', { c: [-8, 8.5], rx: 5 }],
      ['M', 0, 5, 'z-hook', 'Hook', { c: [0, 8.5], rx: 4.5 }], ['N', 8, 5, 'z-hook', 'Hook', { c: [8, 8.5], rx: 5 }],
      ['V', 14, 5],
    ],
    droutes: [['V', 'pts', { pts: [[-3, -5], [-9, -9]], end: 'arrow' }]],
  },
  {
    id: 'p-d2', num: 3, kind: 'defense', cat: 'Defense', name: '2 Boxer',
    short: 'Two deep halves, two flats and two hooks. V covers the middle for a 5 count, then rushes.',
    points: [
      'Call 2 BOXER. Rusher: V, from the middle, on the 5 count.',
      'S and N each take a deep half. W and M are tight hooks and own the middle.',
      'L and R start in the flat. If their man goes vertical, they bail to the deep outside hole (dashed arrow), then come back to the flat once he is covered. That closes the hole Cover 2 leaves.',
      'V starts in the middle, takes any shallow cross for the 5 count, then rushes .',
      'Bend, do not break: we give up the flat and the short sideline. Nothing deep, nothing in the middle.',
      'Weak spots: the deep middle between the halves, and a corner who bails too late.',
    ],
    beats: ['Cover 2', 'Blitz'],
    off: '2x2',
    def: [
      ['S', -8, 12, 'z-half'], ['N', 8, 12, 'z-half'],
      ['L', -14, 5, 'z-flat', 'Flat'], ['R', 14, 5, 'z-flat', 'Flat'],
      ['W', -5, 5, 'z-hook', 'Hook', { c: [-4.5, 8.5], rx: 5 }],
      ['M', 5, 5, 'z-hook', 'Hook', { c: [4.5, 8.5], rx: 5 }],
      ['V', 0, 5],
    ],
    droutes: [
      ['V', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow' }],
      ['L', 'pts', { pts: [[0, 7]], dash: true, end: 'arrow', label: 'Bail' }],
      ['R', 'pts', { pts: [[0, 7]], dash: true, end: 'arrow', label: 'Bail' }],
    ],
  },
  {
    id: 'p-d3', num: 4, kind: 'defense', cat: 'Defense', name: '4 Corgi',
    short: 'Four deep quarters and two flats. V plays the hook for a 5 count, then rushes. A shot-stopper for deep routes.',
    points: [
      'Call 4 CORGI. Rusher: V, from the middle, on the 5 count.',
      'L, S, N and R take a quarter each. W and M are tight hooks in the middle. The flats are given up.',
      'V starts in the middle hook spot, then rushes on the 5 count .',
      'If a receiver comes into a deep defender\'s zone, he plays him man to man.',
      'Weak spots: the short middle and crossing routes (Mesh, Drive).',
    ],
    beats: ['Cover 4', 'Blitz'],
    off: '2x2',
    def: [
      ['L', -13, 11, 'z-quarter'], ['S', -4.5, 12, 'z-quarter'], ['N', 4.5, 12, 'z-quarter'], ['R', 13, 11, 'z-quarter'],
      ['W', -5, 5, 'z-hook', 'Hook', { c: [-4.5, 8.5], rx: 5 }], ['M', 5, 5, 'z-hook', 'Hook', { c: [4.5, 8.5], rx: 5 }],
      ['V', 0, 5],
    ],
    droutes: [['V', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow' }]],
  },
  {
    id: 'p-d11', num: 11, kind: 'defense', cat: 'Defense', name: '4 Corgi · Trips',
    short: 'Quarters against five receivers: three on the right, two on the left, F in the slot. W takes the trips flat and V holds the far hook for the 5 count.',
    points: [
      'Everyone starts close to the line (3 to 5 yards off) and drops into his zone on the snap, as the arrows show. V stays on the far hook and then rushes on the 5 count.',
      'Call 4 CORGI TRIPS (or just \'4 Corgi\' when the offense shows 3x2 with F in the slot). V rushes on the 5 count.',
      'L and S take the two left quarters on X and Y. N and R take the two right quarters on Z and the next receiver inside.',
      'W takes the trips flat, on the inside right receiver (F). M plays the middle hook.',
      'V starts on the far side in the left hook and takes any crosser for the 5 count, then rushes. This is the only thing that covers that crosser, so V must stay with him if he is about to catch it.',
      'If a deep receiver stays in, the quarter defender comes down on a dig or a crosser.',
      'Weak spots: the left flat, and a second crosser behind the first.',
    ],
    beats: ['Trips', 'Cover 4'],
    off: 'empty',
    def: [
      ['L', -13, 4.5, 'z-quarter', null, { c: [-13, 14] }], ['S', -3.5, 5, 'z-quarter', null, { c: [-4, 14] }], ['N', 5.5, 5, 'z-quarter', null, { c: [6, 14] }], ['R', 13.5, 4.5, 'z-quarter', null, { c: [13.5, 14] }],
      ['W', 9.5, 2.5, 'z-flat', 'Flat', { c: [10, 3.5], rx: 3.5 }],
      ['M', 1.5, 2.5, 'z-hook', 'Hook', { c: [2, 8.5], rx: 4.5 }],
      ['V', -7, 2.5, 'z-hook', 'Hook', { c: [-7, 8.5], rx: 4.5 }],
    ],
    droutes: [
      ['L', 'pts', { pts: [[0, 7.5]], end: 'arrow' }], ['S', 'pts', { pts: [[-0.5, 8]], end: 'arrow' }], ['N', 'pts', { pts: [[0.5, 8]], end: 'arrow' }], ['R', 'pts', { pts: [[0, 7.5]], end: 'arrow' }],
      ['M', 'pts', { pts: [[0.5, 4.5]], end: 'arrow' }], ['V', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow', dash: true }],
    ],
  },
  {
    id: 'p-d4', num: 5, kind: 'defense', cat: 'Defense', name: '1 Husky',
    short: 'Everyone plays man, including S on the center. V rushes after a 5 count.',
    points: [
      'Call 1 HUSKY. Rusher: V, from the short middle, on the 5 count.',
      'L on X, W on Y, M on the back, N on H, R on Z, and S on the center. All six eligibles are covered.',
      'If the center stays in to block, S drops into the deep middle and plays free safety.',
      'V starts as a robber in the short middle, takes any shallow cross for the 5 count, then rushes.',
      'Everyone stays on his man the whole play; if the man crosses, switch with the next defender.',
      'Weak spots: rubs and crossers, and a QB who runs once the rush is picked.',
    ],
    beats: ['Man', 'Blitz'],
    off: '2x2', defForm: 'man',
    droutes: [['V', 'pts', { pts: [[3.2, -12]], end: 'arrow' }]],
  },
  {
    id: 'p-d5', num: 6, kind: 'defense', cat: 'Defense', name: '3 Wolves',
    short: 'Three deep thirds and two hooks. V and N rush off the edges on the 5 count.',
    points: [
      'Call 3 WOLVES. Rushers: V (left edge) and N (right edge), on the 5 count.',
      'L, S and R take the deep thirds. W and M take the hooks.',
      'V and N start in the flats, give the offense that look, and both rush on the 5 count .',
      'Rush outside in: take the QB\'s throwing side first and do not let him roll out.',
      'Weak spots: the flats are open after the rush, so quick outs and swings are the throw. W and M must break out to them.',
    ],
    beats: ['Cover 3', 'Blitz'],
    off: '2x2',
    def: [
      ['L', -11, 11, 'z-third'], ['S', 0, 13, 'z-third'], ['R', 11, 11, 'z-third'],
      ['W', -4.5, 5, 'z-hook', 'Hook', { c: [-4, 8.5], rx: 5 }], ['M', 4.5, 5, 'z-hook', 'Hook', { c: [4, 8.5], rx: 5 }],
      ['V', -12.5, 5], ['N', 12.5, 5],
    ],
    droutes: [
      ['V', 'pts', { pts: [[5, -5], [10.5, -8.5]], end: 'arrow' }],
      ['N', 'pts', { pts: [[-5, -5], [-10.5, -8.5]], end: 'arrow' }],
    ],
  },
  {
    id: 'p-d6', num: 7, kind: 'defense', cat: 'Defense', name: '2 Akita · push + mirror',
    short: 'Two deep halves and three hooks. V pushes and L mirrors on the 5 count.',
    points: [
      'Call 2 AKITA. Rushers: V pushes (QB\'s throwing side), L mirrors, on the 5 count.',
      'S and N take the deep halves. W and M share the hooks, and R drops from the flat to the right hook.',
      'V is the push rusher: attack the QB and force him left.',
      'L is the mirror rusher: stay level with the QB, stay wide and do not let him run, then close in.',
      'When a corner rushes, the linebacker on that side floats into the corner\'s flat (dashed arrow, Float). W takes the left flat and M slides over to cover the left hook.',
      'Weak spots: the right flat is open after the push rush. R breaks out for the quick out.',
    ],
    beats: ['Cover 2', 'Blitz'],
    off: '2x2',
    def: [
      ['S', -8, 12, 'z-half'], ['N', 8, 12, 'z-half'],
      ['W', -6, 5, 'z-hook', 'Hook', { c: [-6.5, 8.5], rx: 5.5 }],
      ['M', 0, 5, 'z-hook', 'Hook', { c: [0, 8.5], rx: 5 }],
      ['R', 6, 5, 'z-hook', 'Hook', { c: [6.5, 8.5], rx: 5.5 }],
      ['L', -14, 5], ['V', 14, 5],
    ],
    droutes: [
      ['L', 'pts', { pts: [[2, -3], [7, -6], [12.5, -9]], end: 'arrow', label: 'Mirror' }],
      ['W', 'pts', { pts: [[-7, -1]], dash: true, end: 'arrow', label: 'Float' }],
      ['V', 'pts', { pts: [[-6, -5.5], [-12.5, -9]], end: 'arrow', label: 'Push' }],
    ],
  },
  {
    id: 'p-d7', num: 8, kind: 'defense', cat: 'Defense', name: '1 Pitbull · Safety blitz',
    short: 'Man coverage. S shows deep, then blitzes on the 5 count while M sits soft over the middle.',
    points: [
      'Call 1 PITBULL. Rusher: S, the safety, on the 5 count. This is the one call where V does not rush.',
      'L on X, W on Y, N on H, R on Z. V is on the back. M is on the center and plays soft: he sits about 7 yards deep in the middle, so he sees every cross and drag.',
      'S starts deep in the middle like a free safety, then blitzes from the deep middle on the 5 count. The offense reads a free safety who is not there.',
      'If the center stays in to block, M helps on any shallow cross. If the back stays in, V helps on the nearest receiver.',
      'Weak spots: no deep help once S goes, so a receiver who beats his man is open. Use it when the ball is short of the end zone.',
    ],
    beats: ['Man', 'Blitz'],
    off: '2x2',
    def: [
      ['L', -14, 4.2], ['W', -7, 4.2], ['N', 7, 4.2], ['R', 14, 4.2],
      ['V', 3, 5.2],
      ['M', 0, 7, 'z-hook', 'Soft', { c: [0, 7.5], rx: 4.5, ry: 2.8 }],
      ['S', -5, 13],
    ],
    droutes: [['S', 'pts', { pts: [[4, -17.5]], end: 'arrow' }]],
  },
  {
    id: 'p-d9', num: 9, kind: 'defense', cat: 'Defense', name: '4 Shepherd · Goal line',
    short: 'Four short lanes across the field, two low defenders for the crossers, and V rushing on the 5 count. Built for the last 5 to 10 yards.',
    points: [
      'Call 4 SHEPHERD. Rusher: V, from the middle, on the 5 count.',
      'L, W, N and R each own a lane across the field, about 6 yards deep. Do not chase a receiver out of your lane; pass him on.',
      'M and S sit low in the middle, at 2 yards. They take every drag and cross that comes through the middle, from the LOS to the lane line.',
      'The crosser rule: when a receiver leaves your lane, say "Cross!", let him go and sit on the next receiver who enters. Never follow a crosser across two lanes.',
      'V is the rusher: starts in the middle, then rushes on the 5 count.',
      'Weak spots: a receiver standing still in the seam between two lanes, and the back corner of the end zone. L and R must stay inside the pylon.',
    ],
    beats: ['Zone', 'Blitz'],
    field: { width: 40, length: 20, backfield: 9 },
    off: '2x2',
    def: [
      ['L', -15, 6, 'z-flat', 'Lane', { c: [-15, 6], rx: 5, ry: 2.2 }],
      ['W', -5, 6, 'z-flat', 'Lane', { c: [-5, 6], rx: 5, ry: 2.2 }],
      ['N', 5, 6, 'z-flat', 'Lane', { c: [5, 6], rx: 5, ry: 2.2 }],
      ['R', 15, 6, 'z-flat', 'Lane', { c: [15, 6], rx: 5, ry: 2.2 }],
      ['M', -4.5, 2, 'z-flat', 'Low', { c: [-4.5, 2], rx: 4.5, ry: 1.5 }],
      ['S', 4.5, 2, 'z-flat', 'Low', { c: [4.5, 2], rx: 4.5, ry: 1.5 }],
      ['V', 0, 4],
    ],
    droutes: [['V', 'pts', { pts: [[0, -4], [0, -8.5]], end: 'arrow' }]],
  },
];

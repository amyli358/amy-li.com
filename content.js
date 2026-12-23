// Everything the site says about each activity, in the order the arrow visits them.
//   title, text      what shows beside the paragraph
//   link             optional [address, label]
//   colors           [background, text, line and highlight]
//   line             the drawing, as an SVG path. Start at "M0 300" and end at "H1440".
// The words for "work" are also in index.html, so that they show before this loads.
const ACTIVITIES = {
  work: {
    title: 'Engineering Manager at Datadog',
    text: 'My team builds access controls for both people and AI agents. We’re answering one question: “How do I give agents access to my data, safely?”',
    colors: ['#1f3fd1', '#ffffff', '#ffd84d'],
    line: 'M0 300 H510 V282 H580 V110 H860 V282 H580 H930 V300 H510 H1440',
  },
  pack: {
    title: '160 miles of the AT, solo',
    text: 'My longest solo trip: 12 nights on the Appalachian Trail, from Uncle Johnny’s Nolichucky Hostel to Massie Gap in the Grayson Highlands, home of the wild ponies.',
    colors: ['#0f5c43', '#fff3dc', '#ffb65c'],
    line: 'M0 300 H470 L690 80 L668 58 L690 80 L712 58 L690 80 L910 300 H765 L690 160 L615 300 H1440',
  },
  mtn: {
    title: 'Mt. Baker, 10,781 ft',
    text: 'Up the Easton Glacier, roped up with crampons on. My favorite part was watching the sun come up.',
    colors: ['#bfe0ff', '#14224d', '#1f45c9'],
    line: 'M0 300 H430 L540 190 L585 225 L700 75 V20 L752 40 L700 60 V75 L790 190 L830 160 L960 300 H1440',
  },
  ski: {
    title: 'Mt. Adams',
    text: 'My latest trip: winter camped for the first time, skinned up, then skied all the way down.',
    colors: ['#1456a0', '#ffffff', '#c9f0ff'],
    line: 'M0 300 H420 L560 170 L604 178 L684 50 C 764 50 684 116 764 128 S 754 190 834 200 S 844 250 914 260 S 960 300 1010 300 H1440',
  },
  run: {
    title: '4 marathons',
    text: 'New York three times (2023, 2025, and 2026) and Big Sur once (2024).',
    colors: ['#bd2d0e', '#ffffff', '#ffe0a3'],
    line: 'M0 300 H850 A110 110 0 0 0 850 80 H590 A110 110 0 0 0 590 300 H850 A85 85 0 0 0 850 130 H590 A72 72 0 0 0 590 274 H850 A50 50 0 0 0 850 174 H590 A38 38 0 0 0 590 250 H850 C 920 250 930 300 980 300 H1440',
  },
  swim: {
    title: 'Swimming',
    text: 'Catch me at Chelsea Piers Fitness Masters swim practice!',
    colors: ['#8be0d4', '#0b2f33', '#0a5c6b'],
    line: 'M0 300 H370 C 390 300 392 262 400 248 q 40 -80 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 C 968 264 974 300 1000 300 H1440',
  },
  bike: {
    title: 'Biking',
    text: 'Just got my first bike this summer. I need to learn how to replace a tubeless tire...',
    colors: ['#d4ec5a', '#1f2a08', '#3d6100'],
    line: 'M0 300 H590 A85 85 0 1 1 590.1 300 L590 215 L650 105 H625 H675 H650 L658 128 H800 L692 215 H590 H692 L658 128 H800 L790 88 H830 H790 L845 215 L845 300 A85 85 0 1 1 845.1 300 H1440',
  },
  knit: {
    title: 'The Sophie Hood',
    text: 'What I’m knitting right now.',
    link: ['https://www.ravelry.com/patterns/library/sophie-hood', 'See the pattern on Ravelry →'],
    colors: ['#ffb3d6', '#3d0b26', '#a00d54'],
    line: 'M0 300 H456' + ' c 78 0 88 -190 44 -190 s -34 190 44 190'.repeat(6) + ' H1440',
  },
  read: {
    title: 'A Storm of Swords',
    text: 'George R. R. Martin. Book three of A Song of Ice and Fire, the Game of Thrones books.',
    link: ['https://www.goodreads.com/book/show/62291.A_Storm_of_Swords', 'On Goodreads →'],
    colors: ['#4b2a8c', '#ffffff', '#d9b8ff'],
    line: 'M0 300 H510 V110 C 580 76 660 76 720 116 C 780 76 860 76 930 110 V300 C 860 266 780 266 720 300 V116 V300 C 660 266 580 266 510 300 H1440',
  },
  cook: {
    title: 'Deep in soup season',
    text: 'Vegetarian kitchen, so it’s beans, greens, and lots and lots of garlic.',
    colors: ['#ffd34d', '#33210a', '#8f3500'],
    line: 'M0 300 H580 L562 160 H520 H562 C 575 105 660 88 700 86 C 690 62 750 62 740 86 C 780 88 865 105 878 160 H562 H920 H878 L860 300 H580 H1440',
  },
  // The 24 game shows instead of a title and text. It lives in game.js.
  game: {
    colors: ['#14171f', '#ffffff', '#ff7a5c'],
    line: 'M0 300 H540 L680 170 C 722 124 690 60 622 60 C 575 60 545 90 540 130 C 545 90 575 60 622 60 C 690 60 722 124 680 170 L540 300 H870 V60 L750 225 H920 H870 V300 H1440',
  },
};

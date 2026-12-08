type GuideLink = { label: string; href: string };

export type GuideChapter = {
  id: string;
  title: string;
  description: string;
  note?: string;
  links: GuideLink[];
};

export const guideChapters: GuideChapter[] = [
  {
    id: 'spiritual-neighbors',
    title: 'Spiritual Neighbors',
    description: 'Spend a quiet morning at Crystal Hermitage Gardens, or discover the traditions of meditation and yoga at Ananda Village. This independent spiritual community in the Sierra foothills shares its own guidance for visiting the village, temple and gardens.',
    note: 'Check visitor access, garden hours and program reservations directly before setting out.',
    links: [
      { label: 'Visit Ananda Village', href: 'https://anandavillage.org/home/visit-us/' },
      { label: 'Crystal Hermitage Gardens', href: 'https://crystalhermitage.org/' },
      { label: 'Meditation and yoga at Ananda', href: 'https://meditationretreat.org/the-expanding-light-retreat/' },
    ],
  },
  {
    id: 'into-the-wild',
    title: 'Into the Wild',
    description: 'Follow the South Yuba past granite banks and historic crossings, or take a forest trail into the Sierra. There are quieter waters at Scotts Flat Lake and wooded shores at New Bullards Bar. For a more demanding hike, the Sierra Buttes trail climbs into the high country.',
    note: 'Check trail closures, water conditions and seasonal access before leaving. The South Yuba can run cold and fast.',
    links: [
      { label: 'South Yuba River and Edwards Crossing', href: 'https://www.parks.ca.gov/?page_id=496' },
      { label: 'South Yuba hiking trails', href: 'https://www.parks.ca.gov/?page_id=25632' },
      { label: 'Tahoe National Forest visitor information', href: 'https://www.recreation.gov/camping/gateways/1077' },
      { label: 'Sierra Buttes and area trails', href: 'https://www.visitsierracounty.com/trails' },
      { label: 'New Bullards Bar', href: 'https://www.yubawater.org/253/New-Bullards-Bar' },
      { label: 'Scotts Flat Lake', href: 'https://www.nidwater.com/activities-at-scotts-flat-lake-area' },
    ],
  },
  {
    id: 'the-secret-world-of-fungi',
    title: 'The Secret World of Fungi',
    description: 'After the rains, the forest floor invites a closer look. Seasonal fungus forays and talks from local educators explore the hidden work of fungi, mushroom identification and the region’s wild food traditions. Check the organizer’s listing for dates, access and conditions.',
    note: 'Stay on land open to visitors and leave mushrooms in place. Collection rules and permits vary by land manager. California public health officials advise against picking or eating wild mushrooms. Never eat an unidentified mushroom or use an app, photo or AI to judge whether it is safe.',
    links: [
      { label: 'Yuba Watershed Institute walks and talks', href: 'https://www.yubawatershedinstitute.org/education-events' },
      { label: 'California wild mushroom safety', href: 'https://www.cdph.ca.gov/programs/ccdphp/deodc/ehib/pages/eis/poisonous-mushrooms.aspx' },
    ],
  },
  {
    id: 'winter-escapes',
    title: 'Winter Escapes',
    description: 'Snow changes the rhythm of the Sierra. Set aside a day for a longer mountain excursion to Heavenly, Northstar or Kirkwood. Sugar Bowl is another option at Donner Summit. Closer to the estate, leave a little time for the quiet of the foothills.',
    note: 'Skiing depends on snow, lift operations and road access. Check the resort and Caltrans before travelling.',
    links: [
      { label: 'Heavenly mountain conditions', href: 'https://www.skiheavenly.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx' },
      { label: 'Northstar California mountain conditions', href: 'https://www.northstarcalifornia.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx' },
      { label: 'Kirkwood mountain conditions', href: 'https://www.kirkwood.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx' },
      { label: 'Sugar Bowl at Donner Summit', href: 'https://www.sugarbowl.com/conditions' },
      { label: 'Caltrans road conditions', href: 'https://quickmap.dot.ca.gov/' },
    ],
  },
  {
    id: 'culture-and-creativity',
    title: 'Culture and Creativity',
    description: 'Take an unhurried afternoon in Nevada City. Step into an independent gallery, see what local growers brought to the farmers market, or stay into the evening for live music. The artists, makers and musicians of the foothills give each visit its own character.',
    links: [
      { label: 'Nevada City artists and galleries', href: 'https://www.nevadacitychamber.com/nevada-city-things-to-do/art-galleries-and-artists/' },
      { label: 'Nevada City Farmers Market', href: 'https://www.ncfarmersmarket.org/about' },
      { label: 'Miners Foundry performances', href: 'https://minersfoundry.org/' },
      { label: 'Nevada County arts and culture calendar', href: 'https://www.nevadacountyarts.org/calendar' },
    ],
  },
];

export const guideSeasons = [
  { name: 'Spring', description: 'Garden paths, foothill wildflowers and the pleasure of looking closely.', chapter: 'spiritual-neighbors', label: 'Gardens and quiet walks' },
  { name: 'Summer', description: 'Long days beside the river, in the woods or on open water.', chapter: 'into-the-wild', label: 'Rivers and trails' },
  { name: 'Autumn', description: 'Turning leaves, softer light for photography and woodland walks.', chapter: 'into-the-wild', label: 'Forest trails' },
  { name: 'Winter', description: 'Mountain snow, time to rest and guided fungus walks when the rains and local calendars align.', chapter: 'winter-escapes', label: 'Mountain outings' },
];

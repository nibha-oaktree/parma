export type ActivityCollection = {
  id: string;
  title: string;
  season: string;
  intro: string;
  activities: string[];
  links: readonly (readonly [string, string])[];
  photograph: string;
};

export const activityCollections: ActivityCollection[] = [
  {
    id: 'life-on-the-ridge',
    title: 'Life on the Ridge',
    season: 'Year-round · check seasonal access',
    intro: 'Begin close to home in North San Juan. On the San Juan Ridge, a garden visit, a schoolhouse gathering and an afternoon by the Yuba can each set a different pace.',
    activities: [
      'Visit Ananda Village and ask about access to Crystal Hermitage Gardens. Check the North Columbia Schoolhouse calendar for arts, storytelling and community events.',
      'Walk through historic North Bloomfield at Malakoff Diggins. Check the park’s recommended approach and current access before leaving.',
      'Follow designated South Yuba trails on foot or horseback where permitted. Look for seasonal guided fungi walks for observation and identification. Leave mushrooms in place and never eat unidentified specimens.',
    ],
    links: [
      ['Ananda Village visitor guidance', 'https://anandavillage.org/home/visit-us/'],
      ['Crystal Hermitage Gardens', 'https://crystalhermitage.org/'],
      ['North Columbia Schoolhouse', 'https://www.northcolumbiaschoolhouse.org/'],
      ['Malakoff Diggins & North Bloomfield', 'https://www.parks.ca.gov/?page_id=494'],
      ['South Yuba trails and equestrian access', 'https://www.blm.gov/visit/south-yuba-recreation-area'],
      ['Yuba Watershed Institute walks and talks', 'https://www.yubawatershedinstitute.org/education-events'],
    ],
    photograph: 'A San Juan Ridge landscape, the Schoolhouse or a Yuba riverside trail',
  },
  {
    id: 'historic-gold-country',
    title: 'Historic Gold Country',
    season: 'Year-round · venue schedules vary',
    intro: 'Trade the quiet of the Ridge for the busy streets of Nevada City and Grass Valley. Go for the architecture, then leave time for a gallery, a market or a night of live music.',
    activities: [
      'Old Souls & Wild Hearts follows the region’s history and living Nisenan culture. It covers historic hotels and dining rooms, Nevada City’s independent kitchens, artists and growers.',
    ],
    links: [['Read Old Souls & Wild Hearts', '/around-parma#old-souls-wild-hearts']],
    photograph: 'Historic downtown at blue hour, with lit shop windows',
  },
  {
    id: 'discover-the-lost-sierra',
    title: 'Discover the Lost Sierra',
    season: 'Summer and autumn · snow can limit access',
    intro: 'Follow the North Yuba toward Downieville and Sierra City. The river towns open into a landscape of mining history, high trails and cold mountain lakes.',
    activities: [
      'Explore Downieville and Goodyears Bar, or learn about the Kentucky Mine near Sierra City. Check the museum’s reopening information and the trail stewardship group’s route reports.',
      'Choose a hike toward the Sierra Buttes, Sardine Lakes, the Lakes Basin or Love Falls. High-country access depends on snow, road and trail conditions.',
      'For fishing, gold panning or river outings, check the land manager’s rules for the exact site. Confirm licenses, access and flow conditions first. Cold, fast-moving water can be dangerous.',
    ],
    links: [
      ['Downieville and Goodyears Bar', 'https://www.sierracountychamber.com/River-Canyon'],
      ['Kentucky Mine operator and reopening information', 'https://www.sierracountyhistory.org/'],
      ['Sierra Buttes and Lakes Basin trails', 'https://www.visitsierracounty.com/trails'],
      ['Sardine Lakes visitor information', 'https://www.recreation.gov/camping/campgrounds/234539'],
      ['Loves Falls and area outings', 'https://www.discoverdownieville.com/things-to-do'],
      ['Sierra Buttes Trail Stewardship', 'https://sierratrails.org/'],
      ['California freshwater fishing rules', 'https://wildlife.ca.gov/Regulations/Fishing'],
    ],
    photograph: 'North Yuba beside a trail town, or layered ridges above a verified mountain lake',
  },
  {
    id: 'restore-and-reconnect',
    title: 'Restore & Reconnect',
    season: 'Year-round · advance reservations',
    intro: 'In Sierraville, Sierra Hot Springs offers another kind of quiet. Leave time for a geothermal soak, an unhurried pause and a return to the foothills.',
    activities: [
      'The retreat center describes a spring-fed Meditation Pool, dry sauna and cold plunges. Make reservations in advance and check the operator’s access rules before visiting.',
      'Ananda provides separate opportunities for spiritual exploration. Sierra Hot Springs has listed silent disco on its events calendar. Check for future dates directly with the operator.',
    ],
    links: [
      ['Sierra Hot Springs pools and facilities', 'https://sierrahotsprings.org/water-and-land/'],
      ['Sierra Hot Springs reservations', 'https://sierrahotsprings.org/rooms-and-rates/'],
      ['Sierra Hot Springs events', 'https://sierrahotsprings.org/events/'],
      ['Ananda Village visitor guidance', 'https://anandavillage.org/home/visit-us/'],
    ],
    photograph: 'An approved, unoccupied geothermal pool or an atmospheric Sierraville landscape',
  },
  {
    id: 'beyond-the-foothills',
    title: 'Beyond the Foothills',
    season: 'Winter snow · summer mountain trails',
    intro: 'Set aside more time for Lake Tahoe and the higher country. In winter, the day might be spent on skis or snowshoes. In summer, take a trail into the national forest.',
    activities: [
      'Heavenly, Northstar and Kirkwood are longer regional outings. Check resort operations, weather and Caltrans road conditions before leaving.',
      'Choose a designated snowshoe route or forest trail for the conditions. Check parking, any required permits and seasonal closures before travel.',
    ],
    links: [
      ['Tahoe National Forest visitor information', 'https://www.recreation.gov/camping/gateways/1077'],
      ['Heavenly terrain and lifts', 'https://www.skiheavenly.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx'],
      ['Northstar terrain and lifts', 'https://www.northstarcalifornia.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx'],
      ['Kirkwood terrain and lifts', 'https://www.kirkwood.com/the-mountain/mountain-conditions/terrain-and-lift-status.aspx'],
      ['Donner Memorial State Park snowshoeing', 'https://www.parks.ca.gov/?page_id=503'],
      ['Caltrans road conditions', 'https://quickmap.dot.ca.gov/'],
    ],
    photograph: 'A verified Tahoe winter scene or a trail at the forest edge',
  },
  {
    id: 'bring-your-own-adventure',
    title: 'Bring Your Own Adventure',
    season: 'By prior arrangement · conditions vary',
    intro: 'Ask PARMA in advance about bringing a horse, horse trailer, boat or RV. Share what you plan to bring so the estate can confirm whether it can accommodate your visit.',
    activities: [
      'Confirm equestrian access, vehicle approach, parking, any hookups and restrictions with PARMA before travel. For a separate guided outing, check the local trail-ride operator directly.',
      'Plan boating, paddling or other water sports at New Bullards Bar with the reservoir operator. Check launch access, water levels, equipment requirements and any restrictions.',
    ],
    links: [
      ['Ask PARMA about access', '/contact'],
      ['Camping and RV inquiries', '/camp-rv'],
      ['New Bullards Bar recreation', 'https://www.yubawater.org/253/New-Bullards-Bar'],
      ['South Yuba designated riding trails', 'https://www.blm.gov/visit/south-yuba-recreation-area'],
      ['Yuba River Horses guided trail rides', 'https://www.yubariverhorses.com/guided-trail-rides'],
    ],
    photograph: 'A permission-cleared horse or reservoir launch, labeled with its actual location',
  },
];

export function activityAlbum(id: string) {
  return `Activities / ${id}`;
}

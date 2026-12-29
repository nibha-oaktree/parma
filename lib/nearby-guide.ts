// Use only the destinations that opened during the owner review.
// Keep failed links as ordinary text rather than guessing a replacement.
export const guideUrls = {
  reservoir: "https://www.yubawater.org/253/New-Bullards-Bar",
  marina: "https://bullardsbar.com/marina/",
  scotts: "https://www.nidwater.com/scotts-flat-lake-cascade-shores",
  hoyt: "https://bylt.org/trail/hoyt-trail/",
  river: "https://www.blm.gov/visit/south-yuba-recreation-area",
  bridgeport: "https://parks.ca.gov/?page_id=496",
  pioneer: "https://nrtapplication.org/trails/pioneer-trail",
  sugarloaf: "https://bylt.org/trail/sugarloaf-mountain-trail/",
  ski: "https://www.nevadacitychamber.com/nevada-city-things-to-do/outdoor-recreation/skiing-snowboarding/",
  deerCreek: "https://bylt.org/trail/deer-creek-tribute-trail-system/",
  film: "https://wildandscenicfilmfestival.org/",
  cinema: "https://nevadacityfilmfestival.com/",
  summer: "https://www.nevadacitychamber.com/nevada-city-events/summer-nights/",
  art: "https://www.nevadacitychamber.com/nevada-city-events/first-friday-artwalks/",
  christmas: "https://www.nevadacitychamber.com/nevada-city-events/victorian-christmas/",
  theatre: "https://nevadatheatre.com/about.html",
  museums: "https://nevadacountyhistory.org/visit",
  pan: "https://www.nevadacitychamber.com/history/gold-panning/",
  calendar: "https://www.nevadacitychamber.com/events/",
} as const;

export type GuideURL = typeof guideUrls[keyof typeof guideUrls];

export type NearbyIdea = {
  label: string;
  href?: GuideURL;
  detail?: string;
};

export const localIdeas: { title: string; ideas: NearbyIdea[] }[] = [
  {
    title: "Outdoors",
    ideas: [
      { label: "Spring: see wildflowers by the covered bridge at Bridgeport", href: guideUrls.bridgeport },
      { label: "Summer: mountain biking on the Pioneer Trail with hikers and horseback riders", href: guideUrls.pioneer },
      { label: "Fall: autumn leaves and ridge views from Sugarloaf Mountain", href: guideUrls.sugarloaf },
      { label: "Winter: ski at Donner Summit", href: guideUrls.ski },
      { label: "All year: walk the Deer Creek Tribute Trail from downtown", href: guideUrls.deerCreek },
    ],
  },
  {
    title: "Arts and events",
    ideas: [
      { label: "February: Wild & Scenic Film Festival", href: guideUrls.film },
      { label: "June: Nevada City Film Festival", href: guideUrls.cinema },
      { label: "July: Hot Summer Nights street fair", href: guideUrls.summer },
      { label: "June to August: First Friday Art Walks", href: guideUrls.art },
      { label: "December: Victorian Christmas", href: guideUrls.christmas },
    ],
  },
  {
    title: "Gold Rush history",
    ideas: [
      { label: "Nevada Theatre: see the playhouse that opened in 1865", href: guideUrls.theatre },
      { label: "Empire Mine State Historic Park: gardens and trails" },
      { label: "Malakoff Diggins State Historic Park: hydraulic mining. Humbug Trail is closed." },
      { label: "Narrow Gauge Railroad Museum and Firehouse No. 1 Museum.", href: guideUrls.museums, detail: "Check opening hours." },
      { label: "Gold panning at Bridgeport, Edwards Crossing and Oregon Creek.", href: guideUrls.pan, detail: "Hands and a pan only. Check the rules first." },
    ],
  },
];

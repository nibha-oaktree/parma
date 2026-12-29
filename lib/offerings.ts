export const collections = [
  {
    id: "services",
    title: "Services",
    intro: "Tell us what would make your stay a little easier. We’ll check arrangements for your dates.",
    items: [
      ["chef", "Private chef", "Share the dishes you love, who’s coming and what to leave off the menu. We can arrange a chef to cook for your table."],
      ["catering", "Catering for groups", "From a workshop lunch to a long dinner together, we can help plan a meal around your gathering."],
      ["babysitting", "Babysitting", "Tell us the ages of your children and when you’d like a little time to yourself."],
      ["reservations", "Restaurant reservations", "Let us know what you feel like eating and how many places to set aside. We can help find a table nearby."],
      ["massage", "Massage", "Ask us to arrange a massage for a quiet afternoon on the estate."],
      ["yoga", "Yoga", "Begin the day with movement or wind down together. Tell us how your group likes to practice."],
      ["sound-bath", "Sound bath", "Settle in, close your eyes and listen as the last note fades into the room."],
      ["spa", "Spa and beauty treatments", "Tell us which treatment you have in mind and we’ll check what we can arrange."]
    ]
  },
  {
    id: "on-estate",
    title: "On the estate",
    intro: "Spend a morning making something by hand, or take the afternoon down to the water.",
    items: [
      ["riding", "Horseback riding", ""],
      ["heat", "Sauna, steam and cold plunge", "Move at your own pace between warmth, cool water and rest."],
      ["garden", "The vegetable garden", "Walk among the beds and see what’s growing in this season’s soil."],
      ["table", "Farm-to-table meals", "Begin in the vegetable garden and plan a meal with a private chef around what’s in season."],
      ["water", "The lake and koi pond", "Watch the light travel across the lake or sit quietly beside the koi pond."]
    ]
  },
  {
    id: "making",
    title: "Classes and making",
    intro: "Spend an afternoon at the workbench, in the kitchen or in motion.",
    items: [
      ["wood", "Woodworking", "Follow the grain of a piece of wood as you learn to shape it in the workshop."],
      ["metal", "Welding and fabrication", "Bring a small idea in metal and ask about a guided introduction to the tools."],
      ["cooking", "Cooking classes", "Bring a favorite ingredient or a technique you’d like to learn. Prepare a dish together from the first cut to the final taste."],
      ["cheese", "Fresh cheese lessons", "Watch milk separate into curds and whey, then try your hand at stretching mozzarella."],
      ["cultivation", "Mushroom cultivation", "Learn how to grow culinary mushrooms, from preparing the growing medium to caring for a crop."],
      ["fire", "Fire dance classes", "Explore rhythm and the arc of a moving flame. Classes depend on the season and local fire conditions."],
      ["pole", "Pole dancing classes", "Find your own tempo through turns, balance and expressive movement around the pole."]
    ]
  },
  {
    id: "sierra",
    title: "Out in the Sierra, arranged for you",
    intro: "For rafting, boat rentals, wakeboarding and mushroom walks, we arrange private tours with friends of PARMA who own local companies. Your party travels with them, without a public group. Ask us to make the introductions.",
    items: [
      ["rafting", "River rafting", "Ask about a private day on the river. The season and the snowmelt shape what’s possible."],
      ["boats", "Boat rental", "Let us arrange a boat on a nearby lake for a day out with your own group."],
      ["wake", "Wakeboarding", "Take turns riding the wake on a private outing arranged for your group."],
      ["fungi", "Mushroom picking", "Join a guide on a private woodland walk. Follow the guide’s collection rules and leave unfamiliar fungi in place."],
      ["wine", "Wine tasting", "Explore the region through the wines poured in Grass Valley and Nevada City."],
      ["tour", "Gold Rush town tour", "The state park leads the tour at Malakoff Diggins. We can arrange your visit around its schedule."]
    ]
  },
  {
    id: "ceremony",
    title: "Ceremonies and healing",
    intro: "Quiet gatherings, shaped by conversation and arranged on request.",
    items: [
      ["crystal", "Crystal healing", "A quiet place to sit with the color, weight and texture of stone."],
      ["sound", "Sound bath", "See Services for the sound bath."],
      ["cacao", "Breathwork and cacao", "Gather over a cup of cacao and turn your attention to the rhythm of your breath."],
      ["float", "Float therapy", "An invitation to settle into stillness, with the water holding your weight."],
      ["ceremonies", "Private ceremonies", "Tell us what you wish to mark and who you’d like beside you. We’ll begin with a conversation."]
    ]
  },
  {
    id: "independent",
    title: "Explore on your own",
    intro: "These are independent visits. Choose your own route and check local conditions before setting out.",
    items: [
      ["activities", "Explore the Sierra", "Follow a trail or spend a day beside a river. Browse the seasonal activities guide."],
      ["region", "Beyond PARMA", "Take the back roads to a foothill town. Find gardens, galleries and music in the regional journal."]
    ]
  }
] as const;

export const offerings = collections.flatMap(({ id, items }) =>
  items.map(([slug, name, description]) => ({
    id: slug === "cultivation" ? slug : "visit-" + slug,
    name, description, group: id,
    interest: slug === "sound" ? "Sound bath" : name,
  })),
);

// Temporary illustrative photographs. Keep the numeric source IDs with the alt text.
export const illustrations: Record<string, [number, string]> = {
  "visit-catering": [1640777, "A bowl of greens and sliced vegetables"],
  "visit-reservations": [302899, "Milk poured in a leaf pattern into a cup of coffee"],
  "visit-wood": [172289, "The rings and grain of cut wood"],
  "visit-boats": [1619317, "Canoes pulled up along a timber dock"],
  "visit-crystal": [2099737, "Pink blossom against a pale sky"]
};
export const collectionIds = collections.map(c => c.id);

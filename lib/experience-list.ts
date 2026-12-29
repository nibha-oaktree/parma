// A combined line belongs to one facility, so editors have one place to change it.
// The complete underlying service records remain available in admin.
export const experienceSections = [
  {
    title: "On the land",
    lines: [
      { id: "visit-riding", text: "Horseback riding" },
      { id: "visit-heat", text: "Sauna, steam and cold plunge" },
      { id: "visit-wood", text: "Woodworking and welding" },
      { id: "cultivation", text: "Growing culinary mushrooms" },
      { id: "visit-garden", text: "Time in the garden" },
    ],
  },
  {
    title: "Learn and unwind",
    lines: [
      { id: "visit-cooking", text: "Cooking and fresh mozzarella" },
      { id: "visit-fire", text: "Fire dance and pole dancing" },
      { id: "visit-massage", text: "Massage, yoga and breathwork" },
      { id: "visit-chef", text: "Private chef and catering" },
    ],
  },
  {
    title: "With local friends",
    lines: [
      { id: "visit-rafting", text: "River rafting" },
      { id: "visit-boats", text: "Boats and wakeboarding" },
      { id: "visit-fungi", text: "Guided mushroom picking" },
      { id: "visit-wine", text: "Wine tasting and a Gold Rush tour" },
    ],
  },
] as const;

export function experienceField(id: string) {
  for (const section of experienceSections) {
    const line = section.lines.find(item => item.id === id);
    if (line) return { label: "Experiences · " + section.title, fallback: line.text };
  }
}

export function publicExperiences(rows: { id: string; data: { experienceLabel?: unknown } }[]) {
  const records = new Map(rows.map(row => [row.id, row.data]));
  return experienceSections.flatMap(({ title, lines }) => {
    const items = lines.flatMap(({ id, text }) => {
      const record = records.get(id);
      if (!record) return [];
      return [{ id, label: String(record.experienceLabel || "").trim() || text }];
    });
    return items.length ? [{ title, items }] : [];
  });
}

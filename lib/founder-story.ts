export const founderChapters = [
  { key: 'founderLake', id: 'the-lake', title: 'It Began with a Lake' },
  { key: 'founderHearts', id: 'for-the-hearts-that-dare', title: 'For the Hearts That Dare' },
  { key: 'founderGathering', id: 'raising-our-vibration', title: 'Raising Our Vibration' },
  { key: 'founderSanctuary', id: 'an-ever-evolving-sanctuary', title: 'An Ever-Evolving Sanctuary' },
  { key: 'founderInvitation', id: 'lets-join-hands', title: 'Let’s Join Hands' },
] as const;

export function hasFounderStory(data?: Record<string, unknown>) {
  return data?.founderStoryEnabled === true && founderChapters.every(({ key }) => {
    const text = data[key];
    return typeof text === 'string' && text.trim() !== '';
  });
}

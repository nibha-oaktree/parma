import { publishedOne } from '@/lib/cms-server';
import { creativeDefaults } from '@/lib/creative-content';
import { HealingSection } from '@/components/creative-sections';
import { PageHero, ContactSection } from '@/components/site-sections';
export const metadata={title:'Healing Earth — Future Vision',description:'A future vision for creative reuse, care, and environmental regeneration at PARMA by Nibha. Not an operational program.'};
export default async function HealingEarth(){const data={...creativeDefaults,...await publishedOne('homepage','home')};return <><PageHero eyebrow="HEALING EARTH / FUTURE VISION" title={'The art of\nstarting again.'} intro="Exploring how human wellbeing, artistic imagination, and environmental regeneration might grow together." image=""/><HealingSection data={data} expanded/><ContactSection/></>}

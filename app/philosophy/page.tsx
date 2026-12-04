import { publishedOne } from '@/lib/cms-server';
import { creativeDefaults } from '@/lib/creative-content';
import { PhilosophySection, ConceptSection } from '@/components/creative-sections';
import { PageHero, ContactSection } from '@/components/site-sections';
export const metadata={title:'Our Philosophy',description:'Permaculture, curiosity, care, and the continuing evolution of PARMA by Nibha.'};
export default async function Philosophy(){const data={...creativeDefaults,...await publishedOne('homepage','home')};return <><PageHero eyebrow="OUR PHILOSOPHY" title={'What if we lived\na little differently?'} intro="A place where you can question everything and still feel at home." image=""/><PhilosophySection data={data} expanded/><ConceptSection data={data}/><ContactSection/></>}

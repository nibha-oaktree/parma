import { PageHero, ContactSection } from '@/components/site-sections';
import { NearbySection } from '@/components/nearby-section';
import { publishedOne } from '@/lib/cms-server';
import { nearbyDefaults } from '@/lib/nearby-content';
export const metadata={title:'Beyond PARMA — Explore the Sierra',description:'Explore Tahoe National Forest, Sierra Buttes, Edwards Crossing, kayaking at Scotts Flat and Bullards Bar, Nevada City, and seasonal skiing and snowboarding.'};
export default async function Around(){const data={...nearbyDefaults,...await publishedOne('homepage','home')};return <><PageHero eyebrow="BEYOND PARMA" title={String(data.aroundTitle)} intro={String(data.aroundText)} image=""/><NearbySection data={data} expanded/><ContactSection/></>}

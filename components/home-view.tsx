import { BrandMark } from '@/components/brand-mark';
import { SiteImage } from '@/components/site-image';
import Link from '@/components/site-link';
import { Reveal, FAQ } from '@/components/estate-ui';
import { ContactSection } from '@/components/site-sections';
import { LifeSection } from '@/components/public-cms';
import { isStock, type ContentData } from '@/lib/cms-shared';
import { creativeDefaults, creativeSections } from '@/lib/creative-content';
import { PhilosophySection, HealingSection, ConceptSection, WellnessVision, EditorialText } from './creative-sections';
export function HomeView({home,life=[]}:{home:ContentData;life?:Record<string,unknown>[]}) {
 const d:ContentData={...creativeDefaults,...home};
 const image=String(d.heroImage||'');const authentic=!!image&&!isStock(image);
 const featured=String(d.featuredExperiences||'').split('\n').filter(Boolean).map(line=>{const [title,text,href,image]=line.split('|').map(x=>x.trim());return {title,text,href:href||'/contact',image}});
 const sections:Record<string,React.ReactNode>={
  introduction:<section id="introduction" className="creative-introduction creative-pad"><div className="creative-kicker">25 ACRES / SIERRA NEVADA FOOTHILLS</div><Reveal className="editorial-split"><h2>{String(d.introTitle)}</h2><div><EditorialText text={d.introText}/><Link href="/estate" className="editorial-link">Get to know the place</Link></div></Reveal><div className="estate-facts"><span>25 acres of possibility</span><span>Five private residences</span><span>A five-acre lake</span><span>One-acre koi pond</span></div></section>,
  experiences:<section className="creative-experiences creative-pad"><div className="creative-kicker">THERE IS MORE THAN ONE WAY TO BE HERE</div><div className="creative-experience-list">{featured.map((x)=><Link className="creative-experience" href={x.href} key={x.href}><h2>{x.title}</h2><p>{x.text}</p><span className="experience-invitation">Explore {x.title.toLowerCase()}</span>{x.image&&!isStock(x.image)&&<SiteImage src={x.image} alt={`${x.title} at PARMA by Nibha`} loading="lazy"/>}</Link>)}</div></section>,
  philosophy:<PhilosophySection data={d}/>,healing:<HealingSection data={d}/>,concept:<ConceptSection data={d}/>,
  life:<LifeSection images={(Array.isArray(d.featuredImages)?d.featuredImages:[]).filter(src=>!isStock(src))} media={life}/>,
  founder:d.founderEnabled&&String(d.founderText).trim()?<section className="creative-founder creative-pad"><div className="creative-kicker">FROM THE FOUNDER</div><div className="editorial-split"><h2>{String(d.founderTitle)}</h2><div><EditorialText text={d.founderText}/><span className="founder-signature">Nibha</span></div></div></section>:null,
  contact:<ContactSection form title={String(d.invitationTitle)} description={String(d.invitationText)}/>,
  // Retain previously saved section IDs and their visibility/reordering controls.
  lake:<section className="creative-land creative-pad"><div className="creative-kicker">THE LAND</div><h2>Water. Wilderness.<br/><em>A little room to wonder.</em></h2><p>A five-acre private lake, a one-acre koi pond, and 25 acres of natural surroundings. Access and activities are confirmed with the estate team.</p><Link className="editorial-link" href="/estate">Wander a little further</Link></section>,
  dual:<WellnessVision data={d}/>,gather:<section className="creative-pad creative-gather"><div className="creative-kicker">IN GOOD COMPANY</div><h2>Different minds.<br/>Common ground.</h2><p>Intimate gatherings, music, workshops, retreats, weddings, and cultural exchange. Every arrangement begins with a conversation.</p><Link className="editorial-link" href="/gather">Bring your people</Link></section>,
  faq:<section className="creative-pad"><div className="creative-kicker">A FEW PRACTICAL THINGS</div><h2>Before you find your way here.</h2><FAQ/></section>,
 };
 return <div className="creative-world"><section className={`home-hero creative-hero ${authentic?'has-estate-image':''}`}>
  {authentic&&<SiteImage className="hero-image" src={image} alt="PARMA by Nibha estate photograph" fetchPriority="high"/>}
  <div className="creative-hero-top"><span>NEVADA CITY, CALIFORNIA</span><span>{String(d.positioning)}</span></div>
  <div className="creative-hero-grid"><div className="creative-hero-copy"><div className="hero-brand-signature"><BrandMark/></div><h1>{String(d.headline)}</h1><p>{String(d.subtitle)}</p><div className="creative-actions"><Link className="editorial-link" href={String(d.primaryUrl)}>{String(d.primaryLabel)}</Link><Link className="editorial-link" href={String(d.secondaryUrl)}>{String(d.secondaryLabel)}</Link></div></div>
  {!authentic&&<div className="land-study" aria-hidden="true"><div className="land-orbit orbit-one"/><div className="land-orbit orbit-two"/><div className="land-orbit orbit-three"/><div className="land-stratum"/><span>EARTH / ART / POSSIBILITY</span><i>A study in becoming.</i></div>}</div>
  {d.heroVideo&&<div className="creative-film"><video src={String(d.heroVideo)} poster={authentic?image:undefined} controls playsInline preload="metadata" aria-label="PARMA by Nibha estate film"/></div>}
  <div className="creative-hero-bottom"><Link href="#introduction">Follow your curiosity</Link><span>WILD IN SPIRIT. OPEN BY NATURE.</span></div>
 </section>{(Array.isArray(d.sections)?d.sections:creativeSections).filter(key=>!key.startsWith('!')).map(key=><div className="home-section-wrap" key={key}>{sections[key]}</div>)}</div>;
}

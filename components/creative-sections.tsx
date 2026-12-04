import Link from '@/components/site-link';
import { creativeDefaults } from '@/lib/creative-content';
import type { ContentData } from '@/lib/cms-shared';
export function EditorialText({text}:{text:unknown}) {
  return <>{String(text||'').split(/\n\n/).filter(Boolean).map((p,i)=><p key={i}>{p}</p>)}</>;
}
export function PhilosophySection({data,expanded=false}:{data:ContentData;expanded?:boolean}) {
 const d={...creativeDefaults,...data};
 return <section id="philosophy" className="creative-philosophy creative-pad">
  <div className="creative-kicker">OUR PHILOSOPHY / ROOTED IN PERMACULTURE</div>
  <div className="editorial-split"><h2>{String(d.philosophyTitle)}</h2><div><EditorialText text={d.philosophyText}/><Link className="editorial-link" href={expanded?'/estate':'/philosophy'}>{expanded?'Explore the estate':'A little further into the idea'}</Link></div></div>
  <div className="ethics-row">{[['Earth Care',d.earthCare],['People Care',d.peopleCare],['Fair Share',d.fairShare]].map(([title,text])=><div key={String(title)}><h3>{String(title)}</h3><p>{String(text)}</p></div>)}</div>
  <p className="philosophy-footnote">An approach to the estate’s evolution. A practice in progress, with room to learn.</p>
 </section>;
}
export function HealingSection({data,expanded=false}:{data:ContentData;expanded?:boolean}) {
 const d={...creativeDefaults,...data};
 return <section id="healing-earth" className="creative-healing creative-pad"><div className="creative-kicker">HEALING EARTH / A FUTURE INITIATIVE</div><div className="editorial-split"><div><h2>{String(d.healingTitle)}</h2><p className="editorial-aside">As we restore ourselves,<br/>we learn to restore the world around us.</p></div><div><EditorialText text={d.healingText}/><ul className="possibility-list">{String(d.healingPossibilities).split('\n').filter(Boolean).map(x=><li key={x}>{x}</li>)}</ul><p className="vision-status">Future vision · These are possibilities to explore, not programs currently in operation.</p><Link href={expanded?'/contact?interest=General%20Inquiry':'/healing-earth'} className="editorial-link">{expanded?'Contribute an idea':'Explore Healing Earth'}</Link></div></div></section>;
}
export function ConceptSection({data}:{data:ContentData}) {
 const d={...creativeDefaults,...data};
 return <section id="future-concept" className="creative-concept creative-pad"><div className="concept-study" aria-hidden="true"><div className="glass-arch"/><div className="glass-horizon"/><span>LIGHT / LEAF / CONVERSATION</span></div><div><div className="creative-kicker">AN IDEA TAKING ROOT / FUTURE CONCEPT</div><h2>{String(d.conceptTitle)}</h2><EditorialText text={d.conceptText}/><p className="vision-status">A creative concept, not an existing facility or bookable experience. The drawing is an abstract study.</p><span className="concept-ending">Let nature grow wild.<br/><em>Let imagination run wilder.</em></span></div></section>;
}
export function WellnessVision({data}:{data:ContentData}) {
 const d={...creativeDefaults,...data};return <section className="creative-wellness creative-pad"><div className="creative-kicker">REST, AT YOUR OWN PACE</div><div className="editorial-split"><h2>{String(d.wellnessTitle)}</h2><div><EditorialText text={d.wellnessText}/><h3>Possibilities for another day.</h3><EditorialText text={d.wellnessFuture}/><p className="vision-status">Future experiences are exploratory. This is an invitation to rest and reconnect, without promises of treatment, cures, or physiological detoxification.</p></div></div></section>;
}

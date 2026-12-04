import { homepageDefault } from './cms-shared';
import { creativeDefaults } from './creative-content';
const id='creative-direction-v1';
/** Add the new editorial fields once, without publishing an owner's unrelated drafts. */
export async function applyCreativeUpgrade(db:D1Database){
 if(await db.prepare('SELECT id FROM content_revisions WHERE id=?').bind(id).first())return;
 const now=Date.now();
 await db.prepare("INSERT OR IGNORE INTO home_content (id,draft,published,state,version,updated_at,updated_by) VALUES ('home',?,?,'published',1,?,?)").bind(JSON.stringify(homepageDefault),JSON.stringify(homepageDefault),now,id).run();
 const home=await db.prepare("SELECT draft,published,version FROM home_content WHERE id='home'").first<{draft:string;published:string|null;version:number}>();
 if(!home)throw new Error('Homepage content is not available.');
 const add=(raw:string)=>{const data={...creativeDefaults,...JSON.parse(raw)};if(Array.isArray(data.sections)){const missing=['philosophy','healing','concept','founder'].filter(key=>!data.sections.some((s:string)=>s.replace(/^!/, '')===key));const at=data.sections.findIndex((s:string)=>s.replace(/^!/, '')==='contact');data.sections.splice(at<0?data.sections.length:at,0,...missing)}return JSON.stringify(data)};
 const draft=add(home.draft),published=home.published?add(home.published):null;
 if(draft!==home.draft||published!==home.published){const result=await db.prepare("UPDATE home_content SET draft=?,published=?,version=version+1,updated_at=?,updated_by=? WHERE id='home' AND version=?").bind(draft,published,now,id,home.version).run();if(!result.meta.changes)throw new Error('Creative update will retry after a concurrent save.');}
 const settings=await db.prepare("SELECT draft,published,version FROM site_settings WHERE id='site'").first<{draft:string;published:string|null;version:number}>();
 if(settings){const update=(raw:string)=>{const data=JSON.parse(raw);if(data.tagline==='A LIVING CREATIVE SANCTUARY')data.tagline='A LIVING EXPERIMENT';if(data.seoTitle==='PARMA by Nibha — A Living Creative Sanctuary')data.seoTitle='PARMA by Nibha — What if it could be different?';if(data.seoDescription==='PARMA by Nibha is a 25-acre private creative sanctuary near Nevada City. Community, retreats, creative workshops, gatherings, wellness, and five private residences.')data.seoDescription='An evolving world of nature, art, ideas, and human connection. Explore 25 acres in the Sierra Nevada foothills at PARMA by Nibha.';return JSON.stringify(data)};
 const d=update(settings.draft),p=settings.published?update(settings.published):null;
 if(d!==settings.draft||p!==settings.published){const result=await db.prepare("UPDATE site_settings SET draft=?,published=?,version=version+1,updated_at=?,updated_by=? WHERE id='site' AND version=?").bind(d,p,now,id,settings.version).run();if(!result.meta.changes)throw new Error('Creative settings will retry after a concurrent save.');}}
 await db.prepare("INSERT OR IGNORE INTO content_revisions (id,resource,record_id,data,action,actor,created_at) VALUES (?,'homepage','home',?,'creative-direction','Site creative direction update',?)").bind(id,draft,now).run();
}
let update:Promise<void>|undefined;
export async function ensureCreativeUpgrade(db?:D1Database){if(!db)return;update??=applyCreativeUpgrade(db);try{await update}catch(e){update=undefined;console.error('Creative direction update pending',e instanceof Error?e.message:'Database unavailable')}}

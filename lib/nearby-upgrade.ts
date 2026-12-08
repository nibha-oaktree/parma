import { nearbyDefaults } from './nearby-content';
const id='beyond-parma-v1';
/** Add only regional fields to each existing version; never publish another draft field. */
export async function applyNearbyUpgrade(db:D1Database){
 if(await db.prepare('SELECT id FROM content_revisions WHERE id=?').bind(id).first())return;
 const home=await db.prepare("SELECT draft,published,version FROM home_content WHERE id='home'").first<{draft:string;published:string|null;version:number}>();
 if(!home)return;
 const add=(raw:string)=>{const data={...nearbyDefaults,...JSON.parse(raw)};if(Array.isArray(data.sections)&&!data.sections.some((s:string)=>s.replace(/^!/, '')==='around')){const at=data.sections.findIndex((s:string)=>s.replace(/^!/, '')==='contact');data.sections.splice(at<0?data.sections.length:at,0,'around')}return JSON.stringify(data)};
 const draft=add(home.draft),published=home.published?add(home.published):null,now=Date.now();
 const result=await db.prepare("UPDATE home_content SET draft=?,published=?,version=version+1,updated_at=?,updated_by=? WHERE id='home' AND version=?").bind(draft,published,now,id,home.version).run();
 if(!result.meta.changes)throw new Error('Regional guide update will retry after a concurrent save.');
 await db.prepare("INSERT OR IGNORE INTO content_revisions (id,resource,record_id,data,action,actor,created_at) VALUES (?,'homepage','home',?,'regional-guide','Site regional guide update',?)").bind(id,draft,now).run();
}
let update:Promise<void>|undefined;
export async function ensureNearbyUpgrade(db?:D1Database){if(!db)return;update??=applyNearbyUpgrade(db);try{await update}catch(e){update=undefined;console.error('Regional guide update pending',e instanceof Error?e.message:'Database unavailable')}}

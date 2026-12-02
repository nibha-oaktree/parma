import assert from 'node:assert/strict';
import { BRAND_NAME, rebrandContent, rebrandText } from '../lib/brand';
import { applyBrandUpgrade } from '../lib/brand-upgrade';

assert.equal(rebrandText('PARMA Nature Estate welcomes you to PARMA.'), `${BRAND_NAME} welcomes you to ${BRAND_NAME}.`);
assert.equal(rebrandText(BRAND_NAME), BRAND_NAME);
assert.equal(rebrandText('https://parma-nature-estate.fondbee1024.chatgpt.site/PARMA contact PARMA@example.com'), 'https://parma-nature-estate.fondbee1024.chatgpt.site/PARMA contact PARMA@example.com');
assert.deepEqual(rebrandContent({title:'PARMA retreat',slug:'PARMA-retreat',image:'/media/PARMA',custom:'Keep this',enabled:false}), {title:`${BRAND_NAME} retreat`,slug:'PARMA-retreat',image:'/media/PARMA',custom:'Keep this',enabled:false});

type Row = {id:string;draft:string;published:string|null;version:number;state:string};
const oldDraft={name:'PARMA',email:'owner@example.com',phone:'555',logo:'/media/keep',seoTitle:'PARMA — Owner title',tagline:'Owner tagline',custom:'Untouched'};
const tables: Record<string,Row[]>={site_settings:[{id:'site',draft:JSON.stringify(oldDraft),published:JSON.stringify({...oldDraft,phone:'777'}),version:8,state:'published'}],home_content:[{id:'home',draft:JSON.stringify({headline:'Owner headline',introText:'Life at PARMA',primaryUrl:'/gather'}),published:null,version:3,state:'draft'}]};
const revisions=[{id:'historical',data:'PARMA'}];let marker=false;let updates=0;
const db={
 prepare(sql:string){let args:unknown[]=[];const stmt={
  bind(...values:unknown[]){args=values;return stmt},
  async first(){return marker?{id:args[0]}:null},
  async all(){const table=sql.match(/FROM (\w+)/)?.[1]||'';return {results:tables[table]||[]}},
  async run(){
   if(sql.startsWith('UPDATE ')) {
    const table=sql.match(/^UPDATE (\w+)/)![1];const row=tables[table].find(x=>x.id===args[4]);
    if(!row||row.version!==args[5])return {meta:{changes:0}};
    row.draft=String(args[0]);row.published=args[1]===null?null:String(args[1]);row.version++;updates++;return {meta:{changes:1}};
   }
   if(sql.includes('INTO content_revisions')){marker=true;revisions.push({id:String(args[0]),data:String(args[1])})}
   return {meta:{changes:1}};
  },
 };return stmt},
 async batch(statements:{run:()=>Promise<unknown>}[]){return Promise.all(statements.map(s=>s.run()))},
} as unknown as D1Database;
await applyBrandUpgrade(db);
const settings=JSON.parse(tables.site_settings[0].draft);
assert.equal(settings.name,BRAND_NAME);assert.equal(settings.tagline,'Owner tagline');assert.equal(settings.logo,'/media/keep');assert.equal(settings.phone,'555');assert.equal(JSON.parse(tables.site_settings[0].published!).phone,'777');
assert.equal(JSON.parse(tables.home_content[0].draft).headline,'Owner headline');assert.equal(tables.home_content[0].published,null);assert.equal(tables.home_content[0].state,'draft');
assert.equal(revisions[0].data,'PARMA');assert.equal(revisions.length,2);assert.equal(updates,2);
tables.site_settings[0].draft=JSON.stringify({...settings,name:'A later editable name'});
await applyBrandUpgrade(db);assert.equal(JSON.parse(tables.site_settings[0].draft).name,'A later editable name');assert.equal(updates,2);
console.log('PASS: branding replacement, URL protection, draft/published preservation, revision preservation, one-time upgrade, later settings edits');

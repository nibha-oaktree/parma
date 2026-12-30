// Read-only HTTP smoke checks. No inquiry is stored and no email is sent.
import assert from 'node:assert/strict';
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:5173';
import { previousRoutes, activityRoutes, publicRoutes } from "../tests/navigation.browser.mjs";
const routes=publicRoutes;
const anchors=['madrone','manzanita','cedar','dogwood','studio'];
for(const path of [...previousRoutes,...[1,2,3,4,5].map(n => "/stay/house-"+n)]){
 const response=await fetch(origin+path,{redirect:'manual'});
 assert.equal(response.status,307,path);
 const slug=path.startsWith('/stay/house-') ? anchors[Number(path.at(-1))-1] : '';
 const expected=['/journal','/philosophy','/meet-the-founder','/healing-earth'].includes(path) ? '/story' : path==='/gallery' ? '/estate' : slug ? '/sanctuaries#'+slug : ['/homes','/stay'].includes(path) ? '/sanctuaries' : path==='/around-parma' ? '/experiences#hidden-gems' : activityRoutes.includes(path) ? '/experiences' : '/';
 assert.equal(new URL(response.headers.get('location'),origin).href,origin+expected);
 console.log('PASS temporary redirect',path);
}
const sitemap=await (await fetch(origin+'/sitemap.xml')).text();
assert.equal(sitemap.match(/<loc>/g)?.length,publicRoutes.length);
assert.equal((await fetch(origin+'/unknown-place')).status,404);
assert(sitemap.includes('/sanctuaries</loc>') && !sitemap.includes('/homes</loc>'));
const land = await (await fetch(origin+'/estate')).text();
assert(sitemap.includes('/estate</loc>') && !sitemap.includes('/gallery</loc>'));
assert(land.includes('<h1>The Estate</h1>') && land.includes('Self-reliant by design'));
assert(land.includes('Three wells') && land.includes('runs on propane'));
assert(land.includes('href="/sanctuaries"'));
assert(!land.includes('href="/gallery"'));
const homesHTML = await (await fetch(origin+'/sanctuaries')).text();
assert(homesHTML.includes('<h1>Five sanctuaries</h1>'));
assert(!homesHTML.includes('href="/homes"'));
for (const target of anchors) {
 assert(homesHTML.includes('id="'+target+'"'),target+' fragment');
 assert(homesHTML.includes('href="#'+target+'"'),target+' link');
}
assert(!homesHTML.includes('images.unsplash.com'));
assert(!homesHTML.includes('href="/stay"'));
const guide=await (await fetch(origin+'/experiences')).text();
assert(guide.includes('<h1>Experiences</h1>'));
assert.equal((guide.match(/<figcaption>Stock photo<\/figcaption>/g)||[]).length,1);
assert.equal((guide.match(/Everything is by arrangement[.]<\/p>/g)||[]).length,1);
assert(!guide.includes('href="/contact"'));
assert(guide.includes('id="hidden-gems"'));
const nearbyLinks = [...guide.matchAll(/<a\b[^>]*href="https:[^"]+"[^>]*>/g)]
 .map(match => match[0]).filter(tag => !tag.includes("instagram.com"));
assert(nearbyLinks.length>0);
assert(nearbyLinks.every(tag=>tag.includes('target="_blank"') && tag.includes('rel="noopener noreferrer"')));
assert.equal((guide.match(/Access checked December 2026<\/p>/g)||[]).length,1);
const titles=new Set();
for(const path of routes){const response=await fetch(origin+path);assert.equal(response.status,200,path);const html=await response.text();assert.match(html,/<h1[ >]/,`${path}: heading`);assert.match(html,/<main[^>]*id="main"/,`${path}: main landmark`);const title=html.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title,`${path}: title`);assert.ok(!titles.has(title),`${path}: unique title`);titles.add(title);console.log(`PASS ${path}`)}
for(const path of ['/sitemap.xml','/robots.txt','/favicon.svg','/opengraph-image.svg']){assert.equal((await fetch(origin+path)).status,200,path);console.log(`PASS ${path}`)}
assert.equal((await fetch(origin+'/stay/missing-house')).status,404);

for(const path of ['/admin','/admin/media','/admin/social']){const r=await fetch(origin+path);assert.equal(r.status,200);assert.match(await r.text(),/Sign in with ChatGPT/);}

const status=await (await fetch(origin+'/api/inquiries')).json();assert.equal(typeof status.connected,'boolean');
const post=(data,headers={})=>fetch(origin+'/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin,...headers},body:JSON.stringify(data)});
assert.equal((await post({})).status,400,'server rejects invalid form');
assert.equal((await post({},{Origin:'https://example.org'})).status,403,'server rejects cross-origin form');
if(!status.connected){const response=await post({name:'Website QA',email:'qa@example.com',interest:'General Inquiry',message:'Local integration test — no email should be sent.',consent:true,startedAt:Date.now()-5000});assert.equal(response.status,503);assert.match((await response.json()).error,/not been saved or sent/);console.log('PASS disconnected form reports failure, never false success')}
console.log('All HTTP checks passed.');

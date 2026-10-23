// Local fixture only. This does not send email.
import assert from 'node:assert/strict';
const origin='http://127.0.0.1:5173';const headers={Cookie:'__sites_local_auth=1',Origin:origin,'Content-Type':'application/json'};
const get=path=>fetch(origin+path,{headers});
const overview=await(await get('/api/admin/overview')).json();assert.equal(overview.admin.role,'admin');
assert.equal((await get('/api/admin/users')).status,403,'administrator cannot grant roles');
const r=await get('/api/admin/inquiries?q=Local%20QA%20Inbox');const data=await r.json();assert.equal(r.status,200);assert.equal(data.inquiries.length,1);const id=data.inquiries[0].id;
const update=await fetch(origin+'/api/admin/inquiries',{method:'POST',headers,body:JSON.stringify({id,stage:'contacted',notes:'Private local test note'})});assert.equal(update.status,200);
const changed=await(await get('/api/admin/inquiries?stage=contacted&q=Local%20QA%20Inbox')).json();assert.equal(changed.inquiries[0].notes,'Private local test note');
const csv=await get('/api/admin/inquiries?export=csv&q=Local%20QA%20Inbox');assert.equal(csv.status,200);assert.match(csv.headers.get('content-type'),/text\/csv/);assert.ok((await csv.text()).includes('Private local test note'));
assert.equal((await fetch(origin+'/api/admin/inquiries')).status,403);
console.log('PASS administrator inquiry search/filter, private details/notes, stages, CSV export, and blocked role management');

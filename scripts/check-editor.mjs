// Use only after switching the isolated local fixture to an editor role.
import assert from 'node:assert/strict';
const origin='http://127.0.0.1:5173';const headers={Cookie:'__sites_local_auth=1',Origin:origin,'Content-Type':'application/json'};
const get=path=>fetch(origin+path,{headers});const post=(path,data)=>fetch(origin+path,{method:'POST',headers,body:JSON.stringify(data)});
const overview=await(await get('/api/admin/overview')).json();assert.equal(overview.admin.role,'editor');assert.equal(overview.stats.inquiries,null);
for(const path of ['/api/admin/inquiries','/api/admin/users'])assert.equal((await get(path)).status,403,path);
const home=(await(await get('/api/admin/homepage')).json()).records[0];
assert.equal((await post('/api/admin/homepage',{id:home.id,version:home.version,action:'publish'})).status,403,'editor cannot publish');
assert.equal((await post('/api/admin/homepage',{id:home.id,version:home.version,action:'save',data:home.draft})).status,200,'editor can save a draft');
assert.equal((await post('/api/admin/users',{email:'no@example.com',role:'admin',active:true})).status,403,'editor cannot grant roles');
console.log('PASS editor draft permissions, blocked publication, private inquiry access, and role management');

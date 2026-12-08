// Browser click regression suite. CMS writes are strictly loopback-only.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:5173',local=['127.0.0.1','localhost'].includes(new URL(origin).hostname),out=process.env.QA_OUTPUT||'outputs/creative-local';
await fs.mkdir(out,{recursive:true});const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const results=[],errors=[];
try{for(const [mode,width,height] of [['desktop',1440,1000],['mobile',390,844]]){
 const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce'}),page=await context.newPage();page.setDefaultTimeout(25000);page.setDefaultNavigationTimeout(25000);page.on('pageerror',e=>errors.push({mode,url:page.url(),message:e.message}));
 await page.goto(origin,{waitUntil:'load'});await page.locator('.creative-hero h1').waitFor({state:'visible'});assert.match(await page.locator('h1').innerText(),/What if it could/);
 assert.equal(await page.locator('.creative-founder').count(),0);assert.match(await page.locator('#future-concept').innerText(),/not an existing facility or bookable experience/);assert.match(await page.locator('#healing-earth').innerText(),/not programs currently in operation/);
 assert.equal(await page.locator('.creative-hero img[src*="unsplash"]').count(),0);
 await page.screenshot({path:`${out}/${mode}-home.png`});
 for(const [label,path]of [['The estate','/estate'],['Stay','/stay'],['Create','/create'],['Gather','/gather'],['Restore','/restore'],['Journal','/journal'],['Contact','/contact']]){
  if(mode==='mobile')await page.getByRole('button',{name:'Open menu',exact:true}).click();
  await Promise.all([page.waitForURL(origin+path,{waitUntil:'load'}),page.getByRole('navigation',{name:mode==='mobile'?'Mobile navigation':'Main navigation',exact:true}).getByRole('link',{name:label,exact:true}).click()]);await page.locator('h1').waitFor({state:'visible'});results.push({mode,path,result:'PASS actual navigation click'});await page.goBack({waitUntil:'load'});await page.locator('.creative-hero h1').waitFor({state:'visible'});
 }
 for(const [label,path]of [['A little further into the idea','/philosophy'],['Explore Healing Earth','/healing-earth'],['Explore the region','/around-parma']]){await Promise.all([page.waitForURL(origin+path,{waitUntil:'load'}),page.getByRole('link',{name:label,exact:true}).click()]);await page.locator('h1').waitFor();if(path==='/around-parma'){for(const name of ['Sierra Buttes','Edwards Crossing','Scotts Flat Lake','Bullards Bar Reservoir','Tahoe National Forest','Donner Summit','Nevada City'])await page.getByRole('heading',{name,exact:true}).waitFor();assert.match(await page.locator('body').innerText(),/Skiing \/ snowboarding/);assert.equal(await page.locator('.nearby-card a[target="_blank"]').count(),7);await page.screenshot({path:`${out}/${mode}-region.png`});}results.push({mode,path,result:'PASS contextual link'});await page.goBack({waitUntil:'load'});await page.locator('.creative-hero h1').waitFor();}
 await page.goForward({waitUntil:'load'});await page.locator('h1').waitFor({state:'visible'});await page.waitForLoadState('networkidle');await page.reload({waitUntil:'load'});await page.locator('h1').waitFor();results.push({mode,area:'back/forward/refresh',result:'PASS'});
 await page.goto(origin+'/admin',{waitUntil:'load'});
 if(local){if(await page.getByRole('link',{name:/Sign in with ChatGPT/}).count())await page.getByRole('link',{name:/Sign in with ChatGPT/}).click();await page.getByRole('navigation',{name:'Dashboard navigation'}).waitFor();
  for(const id of ['homepage','media','residences','facilities','events','journal','social','inquiries','settings','users','']){if(mode==='mobile')await page.getByRole('button',{name:'Open dashboard menu',exact:true}).click();const path='/admin'+(id?'/'+id:'');await Promise.all([page.waitForURL(origin+path,{waitUntil:'load'}),page.getByRole('navigation',{name:'Dashboard navigation'}).locator(`a[href="${path}"]`).click()]);await page.locator('h1').waitFor();results.push({mode,path,result:'PASS authorized sidebar click'});}
  if(mode==='desktop'){
   await page.getByRole('navigation',{name:'Dashboard navigation'}).getByRole('link',{name:'Homepage',exact:true}).click();const field=page.getByLabel('Brand philosophy',{exact:true});await field.waitFor();const original=await field.inputValue(),test='Local browser QA: care, curiosity, and imagination.';
   await field.fill(test);await page.getByRole('button',{name:'Save draft',exact:true}).click();await page.getByText('Draft saved. The public website is unchanged.',{exact:true}).waitFor();
   const publicPage=await context.newPage();await publicPage.goto(origin+'/philosophy',{waitUntil:'load'});assert(!(await publicPage.locator('body').innerText()).includes(test));
   const [preview]=await Promise.all([page.waitForEvent('popup'),page.getByRole('button',{name:'Preview draft',exact:true}).click()]);await preview.getByText(test,{exact:true}).waitFor();await preview.close();
   await page.getByRole('button',{name:'Publish',exact:true}).click();await page.getByText('Published. Your changes are now live.',{exact:true}).waitFor();await publicPage.reload({waitUntil:'load'});await publicPage.getByText(test,{exact:true}).waitFor();await publicPage.reload({waitUntil:'load'});await publicPage.getByText(test,{exact:true}).waitFor();
   await field.fill(original);await page.getByRole('button',{name:'Publish',exact:true}).click();await page.getByText('Published. Your changes are now live.',{exact:true}).waitFor();await publicPage.close();
   await page.getByRole('button',{name:'Revision history',exact:true}).click();await page.getByRole('heading',{name:'Revision history',exact:true}).waitFor();results.push({mode,area:'draft, private preview, publish, refresh persistence, revisions, restoration',result:'PASS browser controls'});
   for(const label of ['Healing Earth future vision','Greenhouse tea sanctuary concept','Wellness philosophy & verified access information',"Founder's Note (optional)"])assert(await page.getByLabel(label,{exact:true}).count());
  }
 }else{await page.getByRole('link',{name:/Sign in with ChatGPT/}).waitFor();assert.equal(await page.getByRole('navigation',{name:'Dashboard navigation'}).count(),0);results.push({mode,area:'anonymous admin gate',result:'PASS protected'});}
 await context.close();console.log('PASS',mode);
}
assert.equal(errors.length,0,JSON.stringify(errors));await fs.writeFile(`${out}/results.json`,JSON.stringify({origin,results,errors},null,2));console.log('PASS',results.length,'browser checks');}finally{await browser.close()}

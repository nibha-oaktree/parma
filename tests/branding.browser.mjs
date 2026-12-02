/** Actual-click QA. BASE_URL defaults to local; production is read-only.
 * PLAYWRIGHT_MODULE may point at the bundled Playwright index.mjs.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.BASE_URL||'http://127.0.0.1:5173';
const local=new URL(origin).hostname==='127.0.0.1';
const brand='PARMA by Nibha';
const output=process.env.QA_OUTPUT||'outputs/branding-local';await fs.mkdir(output,{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const results=[],errors=[];
try {
 for(const [mode,width,height]of [['desktop',1440,1000],['mobile',390,844]]) {
  const context=await b.newContext({viewport:{width,height}});const page=await context.newPage();page.setDefaultTimeout(20000);page.setDefaultNavigationTimeout(20000);
  page.on('pageerror',e=>errors.push({mode,error:e.message}));
  await page.goto(origin,{waitUntil:'domcontentloaded'});
  await page.locator('.wordmark .brand-signature').waitFor();
  assert((await page.title()).includes(brand));
  assert.equal(await page.locator('meta[property="og:site_name"]').getAttribute('content'),brand);
  assert.equal(await page.locator('script[type="application/ld+json"]').evaluate(el=>JSON.parse(el.textContent).name),brand);
  const style=await page.locator('.wordmark .brand-signature').evaluate(el=>({italic:getComputedStyle(el).fontStyle,y:el.getBoundingClientRect().y,size:parseFloat(getComputedStyle(el).fontSize)}));
  const primary=await page.locator('.wordmark .brand-primary').evaluate(el=>({y:el.getBoundingClientRect().y,size:parseFloat(getComputedStyle(el).fontSize)}));
  assert(style.italic==='italic'&&style.y>primary.y&&style.size<primary.size);
  assert(await page.locator('footer').innerText().then(t=>t.includes('PARMA')&&t.includes('by Nibha')));
  await page.screenshot({path:`${output}/${mode}-home.png`});
  for(const [label,path]of [['The estate','/estate'],['Gather','/gather'],['Create','/create'],['Restore','/restore'],['Stay','/stay'],['Journal','/journal'],['Contact','/contact']]) {
   if(mode==='mobile')await page.getByRole('button',{name:'Open menu',exact:true}).click();
   const nav=page.getByRole('navigation',{name:mode==='mobile'?'Mobile navigation':'Main navigation',exact:true});
   await Promise.all([page.waitForURL(origin+path,{waitUntil:'domcontentloaded'}),nav.getByRole('link',{name:label,exact:true}).click()]);
   await page.locator('h1').waitFor({state:'visible'});assert((await page.title()).includes(brand));
   const text=(await page.locator('body').innerText()).replace(/\s+/g,' ');
   assert(!/\bPARMA\b(?! by Nibha)/i.test(text),`Old brand on ${path}`);
   results.push({mode,path,result:'PASS actual click, heading, title, copy'});
   await page.goBack({waitUntil:'domcontentloaded'});
  }
  for(const [label,path]of [['Camp & RV','/camp-rv'],['Gallery','/gallery'],['Events','/events']]) {
   await Promise.all([page.waitForURL(origin+path,{waitUntil:'domcontentloaded'}),page.getByRole('navigation',{name:'Footer navigation'}).getByRole('link',{name:label,exact:true}).click()]);await page.locator('h1').waitFor();results.push({mode,path,result:'PASS footer click'});await page.goBack({waitUntil:'domcontentloaded'});
  }
  await page.goto(origin+'/admin',{waitUntil:'domcontentloaded'});
  if(await page.getByRole('link',{name:/Sign in with ChatGPT/}).count()) {
   assert(await page.getByRole('img', {name:brand,exact:true}).count() > 0);
   if(local)await Promise.all([page.waitForURL(origin+'/admin',{waitUntil:'domcontentloaded'}),page.getByRole('link',{name:/Sign in with ChatGPT/}).click()]);
   else results.push({mode,path:'/admin',result:'PASS branded anonymous gate; authenticated live sidebar unavailable'});
  }
  if(local) {
   await page.getByRole('navigation',{name:'Dashboard navigation'}).waitFor();
   for(const id of ['homepage','media','residences','facilities','events','journal','social','inquiries','settings','users','']) {
    if(mode==='mobile')await page.getByRole('button',{name:'Open dashboard menu',exact:true}).click();
    const path='/admin'+(id?'/'+id:'');
    await Promise.all([page.waitForURL(origin+path,{waitUntil:'domcontentloaded'}),page.getByRole('navigation',{name:'Dashboard navigation'}).locator(`a[href="${path}"]`).click()]);await page.locator('h1').waitFor();
    if(id==='settings') {await page.getByLabel('Estate name',{exact:true}).waitFor();assert.equal(await page.getByLabel('Estate name',{exact:true}).inputValue(),brand)}
    results.push({mode,path,result:'PASS authenticated sidebar click'});
   }
   await page.screenshot({path:`${output}/${mode}-admin.png`});
  }
  await context.close();console.log('PASS',mode);
 }
 assert.equal(errors.length,0,JSON.stringify(errors));
 await fs.writeFile(`${output}/results.json`,JSON.stringify({origin,results,errors},null,2));console.log('PASS',results.length,'browser checks',errors);
} finally {await b.close()}

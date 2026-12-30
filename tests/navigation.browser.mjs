/** Browser regression suite for the project's CUA browser harness.
 * Run from cua_repl: import this module, then runPublic(tab), runAdmin(tab).
 * Every transition uses a real native click; no DOM click injection or HTTP checks.
 * Only reads production. Local sign-in fixture is explicitly loopback-only.
 */
export const publicRoutes = ['/', '/estate', '/sanctuaries', '/experiences', '/story'];
export const activityRoutes = ['/services', '/activities', '/restore', '/create', '/gather', '/camp-rv', '/events'];
export const previousRoutes = [
  '/homes', '/stay', ...activityRoutes, '/wellness',
  '/gallery', '/journal', '/philosophy',
  '/meet-the-founder', '/healing-earth', '/around-parma', '/contact', '/privacy', '/terms', '/accessibility',
];
export const adminRoutes = ['/admin', ...['homepage','media','residences','facilities','events','journal','social','inquiries','settings','users'].map(x=>`/admin/${x}`)];
const state = tab => tab.getAXState({emit:false,disableDiffing:true});
function indexOf(tree, predicate) {
 const line=tree.split('\n').find(predicate);
 if(!line) throw new Error('Missing visible control');
 return Number(line.trim().match(/^\d+/)[0]);
}
export async function assertPage(tab,path) {
 let tree='';
 for(let n=0;n<6;n++) {
  tree=await state(tab);
  const url=tree.match(/URL: "(https?:\/\/[^"]+)"/);
  if(url && new URL(url[1].replace(/\.$/,'')).pathname===path && /heading/.test(tree)) return tree;
 }
 throw new Error(`Destination did not render: ${path}; ${tree.slice(0,220)}`);
}
export async function clickPath(tab,path,{last=false}={}) {
 const tree=await state(tab);
 const lines=tree.split('\n').filter(l=>l.includes('link ')&&l.includes('Value: '));
 const matches=lines.filter(l=>{
  const value=l.split('Value: ')[1];
  try{return new URL(value.startsWith('http')?value:`https://${value}`).pathname===path}catch{return false}
 });
 if(!matches.length) throw new Error(`No visible link to ${path}`);
 const line=last?matches.at(-1):matches[0];
 await tab.click(Number(line.trim().match(/^\d+/)[0]));
 return assertPage(tab,path);
}
export async function runPublic(tab, {mobile=false}={}) {
 const tree = await assertPage(tab, '/');
 if (mobile) {
   await tab.click(indexOf(tree, line => line.includes('button') && line.includes('Open menu')));
 }
 const menu = await state(tab);
 if (menu.includes('Coming next') || !menu.includes('coming soon')) throw Error('Check pending navigation labels');
 if (menu.split('\n').some(line => line.includes('link ') &&
     previousRoutes.some(path => line.includes('Value: ') && line.split('Value: ')[1].split(/[?#\s]/)[0].endsWith(path)))) {
   throw Error('Hidden page still linked');
 }
 const rows=[];
 await clickPath(tab,'/experiences');
 await tab.goto(new URL('/',await tab.url()).href);
 if(mobile) {
   const top = await state(tab);
   await tab.click(indexOf(top, line => line.includes('button') && line.includes('Open menu')));
 }
 await clickPath(tab,'/sanctuaries');
 await tab.goto(new URL('/',await tab.url()).href);
 for (const path of previousRoutes) {
   await tab.goto(new URL(path, await tab.url()).href);
   const target = ['/journal','/philosophy','/meet-the-founder','/healing-earth'].includes(path) ? '/story' : path === '/gallery' ? '/estate' : ['/homes','/stay'].includes(path) ? '/sanctuaries' : (activityRoutes.includes(path) || path === '/around-parma') ? '/experiences' : '/';
   await assertPage(tab, target);
   rows.push({path, result:'returned to ' + target});
 }
 return rows;
}
export async function signInLocal(tab) {
 const tree=await state(tab);
 if(!tree.includes('127.0.0.1:')) throw new Error('Test fixture is local-only');
 await tab.click(indexOf(tree,l=>l.includes('link')&&/Sign in/i.test(l)));
 return assertPage(tab,'/admin');
}
export async function runAdmin(tab,{mobile=false}={}) {
 const results=[];
 for(const path of adminRoutes.filter(p=>p!='/admin')) {
  if(mobile) {
   const tree=await state(tab);
   await tab.click(indexOf(tree,l=>l.includes('button')&&l.includes('Open dashboard menu')));
   await state(tab);
  }
  await clickPath(tab,path);results.push({path,result:'sidebar clicked and rendered'});
 }
 return results;
}
export async function assertBlocked(tab) {
 const tree=await state(tab);
 if(!/Sign in|not.*invit|not.*authoriz|Access denied/i.test(tree)||tree.includes('Dashboard navigation')) throw new Error('Admin gate failed');
 return 'Unauthorized visitor blocked';
}

/** Click every rendered internal link in a page's main content (including CTAs,
 * residence/event detail links and query-string inquiry links), then go back.
 * Empty event/journal collections intentionally require no production fixtures.
 */
export async function runContentLinks(tab) {
 const original=await state(tab);
 const originURL=new URL(original.match(/URL: "(https?:\/\/[^\"]+)"/)[1]);
 const main=original.split('container main')[1]?.split('container Footer navigation')[0]||'';
 const hrefs=[...new Set(main.split('\n').filter(l=>l.includes('link ')&&l.includes('Value: ')).map(l=>l.split('Value: ')[1]))];
 const results=[];
 for(const href of hrefs) {
  const dest=new URL(href.startsWith('http')?href:`${originURL.protocol}//${href}`);
  if(dest.origin!==originURL.origin||dest.hash||dest.pathname.startsWith('/admin')) continue;
  const tree=await state(tab);
  const index=indexOf(tree,l=>l.includes('link ')&&l.endsWith(`Value: ${href}`));
  await tab.click(index); await assertPage(tab,dest.pathname);
  results.push(dest.pathname+dest.search);
  await tab.back(); await assertPage(tab,originURL.pathname);
 }
 return results;
}

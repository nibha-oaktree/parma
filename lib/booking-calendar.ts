import { night, validDay, type Quote } from "./stay";

export type OwnerNight = {home:string; night:string; source:string; note:string};
export type PendingStay = {
  id:string; name:string; email:string; phone:string; message:string;
  quote:Quote; decision:string; delivery:string;
};
export type Diary = {nights:OwnerNight[]; requests:PendingStay[]};
export type Change = {action:"block"|"free"|"book"|"decline"; homes:string[]; dates:string[]; note:string; id:string};

export function resolveChange(calendar:Diary,ids:string[],c:Change):Diary{
  if(!["block","free","book","decline"].includes(c.action))throw Error("Choose a calendar action.");
  const decision=c.action==="book"||c.action==="decline";
  const row=calendar.requests.find(q=>q.id===c.id);
  if(decision&&(!row||row.decision!=="pending"))throw Error("This request is no longer pending.");
  if(!decision && (!Array.isArray(c.dates)||c.dates.length>366||!c.dates.length||c.dates.some(day=>!validDay(day))))
    throw Error("Select at least one valid night.");
  if(!Array.isArray(c.homes)||c.homes.some(key=>!ids.includes(key)))throw Error("Choose a listed home.");
  if(typeof c.note!=="string" || c.note.length>300)throw Error("Keep the private note under 300 characters.");
  const requests=calendar.requests.map(r=>decision&&r.id===c.id?
    {...r,decision:c.action==="book"?"booked":"declined"}:r);
  if(c.action==="decline")return {...calendar,requests};
  const dates=new Set<string>();
  let targets=[...new Set(c.homes)];
  if(c.action==="book" && row){
    const q=row.quote;
    if(q.nights<1||q.nights>366||!validDay(q.arrival)||!validDay(q.departure)||night(q.arrival,q.nights)!==q.departure)
      throw Error("Check the dates before marking them booked.");
    if(q.home==="any"&&targets.length!==1)throw Error("Choose one home.");
    if(q.home==="many"&&targets.length<2)throw Error("Select at least two homes.");
    if(q.home!=="many"&&q.home!=="any")targets=[q.home];
    for(let i=0;i<q.nights;i++)dates.add(night(q.arrival,i));
  }else c.dates.forEach(d=>dates.add(d));
  if(!targets.length || targets.some(id=>!ids.includes(id)))throw Error("Choose an available home.");
  const matched=(b:OwnerNight)=>targets.includes(b.home)&&dates.has(b.night);
  if(c.action==="free"){
    if(calendar.nights.some(b=>matched(b)&&b.source!=="owner"))throw Error("Booked nights are protected. Select personal blocks only.");
    return {requests,nights:calendar.nights.filter(n=>!matched(n))};
  }
  if(calendar.nights.some(matched))throw Error("One or more nights are unavailable. Refresh the calendar and try again.");
  const nights=calendar.nights.slice();
  for(const home of targets)for(const day of dates)nights.push({home,night:day,source:c.action==="book"?c.id:"owner",note:c.note.trim()});
  return {nights,requests};
}

export type HomeRate = {
  id:string; name:string; nightly?:number; cleaning?:number; minimum?:number; maximum?:number;
};
export type Availability = {
  today:string; homes:HomeRate[]; unavailable:{home:string;date:string}[];
  open:boolean; mock?:boolean;
};
export type Stay = {home:string; arrival:string; departure:string; guests:string};
export type Guest = {first:string; last:string; email:string; phone:string; comments:string};
export type Issue = Partial<Record<keyof Stay|keyof Guest,string>>;
export type Quote = Stay & {label:string; nights:number; charges:string[]; total?:string};
export const disclaimer = "This is a request, not a confirmed booking. Nothing is charged.";
export const flexible = "We'll send the price with our reply.";
export function localDay(now=new Date()) {
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
  return ["year","month","day"].map(k=>parts.find(p=>p.type===k)!.value).join("-");
}
export function validDay(s:string) {
  return typeof s==="string" && /^\d{4}-\d{2}-\d{2}$/.test(s) &&
    Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
}
export function night(date:string,n:number) {
  return new Date(Date.parse(date)+n*86400000).toISOString().slice(0,10);
}
export function freeHomes(calendar:Availability,home:string,start:string,end:string){
  const busy=new Set(calendar.unavailable.filter(x=>x.date>=start && x.date<end).map(x=>x.home));
  return calendar.homes.filter(h=>(home==="any"||home==="many"||home===h.id)&&!busy.has("*")&&!busy.has(h.id));
}
export function guestIssues(g:Guest) {
  const errors:Issue={};
  if(!g.first || g.first.length>70)errors.first="Enter your first name.";
  if(!g.last || g.last.length>70)errors.last="Enter your last name.";
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g.email)||g.email.length>254)errors.email="Enter your email address.";
  if(!/^\+[1-9]\d{6,14}$/.test(g.phone.replace(/[ ().-]/g,"")))errors.phone="Start with + and your country code.";
  if(g.comments.length>2500)errors.comments="Please keep your comments under 2,500 characters.";
  return errors;
}

export function quoteStay(calendar:Availability,stay:Stay):{errors:Issue;quote?:Quote} {
  const {home,arrival,departure,guests}=stay;
  const record=calendar.homes.find(x=>x.id===home);
  const errors:Issue={};
  if(!validDay(arrival)||arrival<calendar.today)errors.arrival="Choose today or a later check-in.";
  if(!validDay(departure)||departure<=arrival)errors.departure="Choose a check-out after check-in.";
  if(!record && home!=="any"&&home!=="many")errors.home="Choose a home.";
  if(!/^[1-9]\d*$/.test(guests)||!Number.isSafeInteger(Number(guests)))errors.guests="Enter the number of guests.";
  if(Object.keys(errors).length)return {errors};
  const nights=(Date.parse(departure)-Date.parse(arrival))/86400000;
  const available=freeHomes(calendar,home,arrival,departure);
  if(available.length<(home==="many"?2:1))errors.arrival="Those nights are unavailable. Please choose new dates.";
  if(!available.some(h=>!h.minimum||nights>=h.minimum))errors.departure=record?.minimum
    ? "Please choose at least "+record.minimum+" nights." : "Please choose a longer stay.";
  if(!available.some(h=>(!h.minimum||nights>=h.minimum)&&(!h.maximum||Number(guests)<=h.maximum))&&home!=="many")
    errors.guests=record?.maximum?"This home takes up to "+record.maximum+" guests.":"Please check the number of guests.";
  if(Object.keys(errors).length)return {errors};
  const money=(cents:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(cents/100);
  const charges:string[]=[];
  let total:string|undefined;
  if(record?.nightly!=null){
    charges.push(nights+" × "+money(record.nightly)+" = "+money(record.nightly*nights));
    if(record.cleaning!=null)charges.push("Cleaning fee: "+money(record.cleaning));
    total=money(nights*record.nightly+(record.cleaning||0));
  }
  const label=record?.name||(home==="any"?"No preference":"More than one home");
  return {errors,quote:{home,arrival,departure,guests,label,nights,charges,total}};
}
export function reservationMail(guest:Guest,q:Quote,reference:string){
  const escaped = (value:string)=>value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const summary=[ "Reference: "+reference,q.label, "Check-in: "+q.arrival,"Check-out: "+q.departure,
    "Nights: "+q.nights,"Guests: "+q.guests,...q.charges,q.total?"Estimated total: "+q.total:flexible,
    disclaimer,"PARMA will reply to your request."].join("\n");
  return {
    owner:[summary,"",...[guest.first+" "+guest.last,guest.email,guest.phone,guest.comments].map(escaped)].join("\n"),
    guest:summary,
  };
}

import { reviewMode } from "@/lib/launch";
import { database, published, publishedOne, runtime } from "@/lib/cms-server";
import { homes } from "@/lib/visitor-pages";
import { homeSummary } from "@/lib/residence-summary";
import { inquiryLimit } from "@/lib/inquiry-limit";
import { guestIssues, localDay, quoteStay, reservationMail, type Availability, type Guest, type HomeRate, type Stay } from "@/lib/stay";

export const dynamic="force-dynamic";
function reply(body:unknown,status=200) {
  return Response.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
}
function amount(value:unknown) {
  return typeof value==="number" && Number.isFinite(value) && value>=0 ? Math.round(value*100) : undefined;
}
async function calendar():Promise<Availability> {
  const today=localDay();
  const [items,settings,rows]=await Promise.all([
    published("residences"),publishedOne("settings","site"),
    database().prepare("SELECT home,night AS date FROM reservation_nights WHERE night>=? ORDER BY night").bind(today).all<{home:string;date:string}>(),
  ]);
  const list:HomeRate[]=[];
  for(const home of homes){
    const record=items.find(x=>x.id===home.id)?.data;
    if(!record)continue;
    list.push({id:home.id,name:homeSummary(home,record).name,
      nightly:amount(record.nightlyRate),cleaning:amount(record.cleaningFee),
      minimum:Number(record.minimumNights)||undefined,maximum:Number(record.capacity)||undefined});
  }
  return {today,open:settings?.stayStatus==="Open",homes:list,unavailable:rows.results};
}

export async function GET(){
  if (!reviewMode()) return reply({error:"Stays are closed."}, 403);
  try{return reply(await calendar())}
  catch{return reply({error:"Calendar unavailable."},503)}
}

export async function POST(request:Request){
  if (!reviewMode()) return reply({error:"Stays are closed."}, 403);
  if(request.headers.get("Origin")!==new URL(request.url).origin || !request.headers.get("content-type")?.startsWith("application/json"))
    return reply({error:"Use the form on this site."},403);
  const input=await request.text();
  if(input.length>14000)return reply({error:"Please shorten your message."},413);
  let raw:Record<string,unknown>;
  try {raw=JSON.parse(input);if(!raw||typeof raw!=="object")throw Error()}catch{return reply({error:"Please check the form."},400)}
  const text=(key:string)=>typeof raw[key]==="string"?raw[key].trim():"";
  const stay:Stay={home:text("home"),arrival:text("arrival"),departure:text("departure"),guests:text("guests")};
  const requestKey=text("token");
  const db=database();
  const isRequest=raw.action==="request";
  if(!isRequest&&raw.action!=="quote")return reply({error:"Choose your dates first."},400);
  if(isRequest && !/^[a-f0-9-]{36}$/.test(requestKey))return reply({error:"Please review your dates again."},400);
  try {
    const inventory=await calendar();
    const {errors,quote}=quoteStay(inventory,stay);
    if(!quote)return reply({errors},400);
    if(!isRequest)return reply({quote});
    const visitor:Guest={first:text("first"),last:text("last"),phone:text("phone"),email:text("email"),comments:text("comments")};
    const issues=guestIssues(visitor);
    if(Object.keys(issues).length)return reply({errors:issues},400);
    const now=Date.now();
    const limit=await inquiryLimit(request,db,runtime().RATE_LIMIT_SALT!,now);
    if(limit)return limit;
    const id=crypto.randomUUID();
    const details={name:visitor.first+" "+visitor.last,email:visitor.email,phone:visitor.phone,
      interest:"Reservation request",arrival:stay.arrival,departure:stay.departure,guests:stay.guests,
      accommodation:quote.label,message:visitor.comments,source:"Plan your stay"};
    // Guard both writes with the same token. D1 batches commit as one transaction.
    const availableIds=inventory.homes
      .filter(h=>stay.home==="any"||stay.home==="many"||h.id===stay.home)
      .filter(h=>(!h.minimum||quote.nights>=h.minimum)&&(!h.maximum||stay.home==="many"||Number(stay.guests)<=h.maximum))
      .map(h=>h.id);
    // The availability read and the new inquiry share a single atomic statement.
    const result=await db.batch([
      db.prepare(`INSERT INTO inquiries (id,created_at,name,email,interest,details,status,consent_at,privacy_version)
        SELECT ?,?,?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM reservation_requests WHERE request_key=?)
        AND (SELECT COUNT(*) FROM json_each(?) AS h WHERE NOT EXISTS
          (SELECT 1 FROM reservation_nights WHERE home IN (h.value,'*') AND night>=? AND night<?))>=?`)
        .bind(id,now,details.name,visitor.email,details.interest,JSON.stringify(details),"saved",now,"2026-12-30",requestKey,
          JSON.stringify(availableIds),stay.arrival,stay.departure,stay.home==="many"?2:1),
      db.prepare("INSERT INTO reservation_requests (inquiry_id,request_key,home,arrival,departure,guests,snapshot) SELECT ?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM inquiries WHERE id=?)")
        .bind(id,requestKey,stay.home,stay.arrival,stay.departure,Number(stay.guests),JSON.stringify(quote),id),
    ]);
    if(!result[1].meta.changes){
      const row=await db.prepare("SELECT inquiry_id,snapshot,delivery FROM reservation_requests WHERE request_key=?").bind(requestKey).first<{inquiry_id:string;snapshot:string;delivery:string}>();
      if(!row)return reply({errors:{arrival:"Those nights have just become unavailable. Choose new dates."}},409);
      return reply({quote:JSON.parse(row.snapshot),reference:row.inquiry_id,notice:"This request is already saved. Please keep your reference."});
    }
    const emails=reservationMail(visitor,quote,id);
    // There is deliberately no live transport for reservations until approved.
    const channel = runtime() as unknown as {RESERVATION_TEST_MAIL?:string};
    const batch = [
      {to:runtime().INQUIRY_TO_EMAIL,reply_to:visitor.email,subject:"Reservation request "+id,text:emails.owner},
      {to:visitor.email,subject:"Your reservation request "+id,text:emails.guest},
    ];
    let delivery="email_failed";
    if(channel.RESERVATION_TEST_MAIL==="accept" && batch.every(item=>item.to&&item.text)) {
      delivery="mock_accepted";
    }
    if(channel.RESERVATION_TEST_MAIL==="intercept" && runtime().RESEND_API_KEY==="MOCK"
      && new URL(request.url).hostname==="127.0.0.1" && visitor.email.endsWith("@example.test")
      && runtime().INQUIRY_TO_EMAIL?.endsWith("@example.test")) {
      try {
        const response=await fetch("https://api.resend.com/emails/batch",{
          method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":"parma-"+id},
          body:JSON.stringify(batch.map(item=>({...item,to:[item.to],from:runtime().INQUIRY_FROM_EMAIL}))),
          signal:AbortSignal.timeout(5000)
        });
        if(response.ok) delivery="mock_accepted";
      }catch{ /* The saved inquiry remains visible to its owner. */ }
    }
    await db.batch([
      db.prepare("UPDATE reservation_requests SET delivery=? WHERE inquiry_id=?").bind(delivery,id),
      db.prepare("UPDATE inquiries SET status=? WHERE id=?").bind(delivery==="email_failed"?delivery:"saved",id),
    ]);
    return reply({reference:id,quote,notice:delivery==="email_failed"?"Your request was saved, but email delivery failed. Please keep this reference.":"Test only. Both emails were simulated."});
  } catch {
    return reply({error:"We couldn’t verify this request. Contact us before sending another one."},503);
  }
}

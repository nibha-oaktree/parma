import { requireAdmin, adminError, privateHeaders } from "@/lib/admin-auth";
import { database, published } from "@/lib/cms-server";
import { homes } from "@/lib/visitor-pages";
import { homeSummary } from "@/lib/residence-summary";
import { resolveChange, type Diary, type Change, type OwnerNight } from "@/lib/booking-calendar";

export const dynamic="force-dynamic";
const respond=(data:unknown,status=200)=>Response.json(data,{status,headers:privateHeaders});

async function state() {
  const db=database();
  const [records,blocks,inbox]=await Promise.all([
    published("residences"),
    db.prepare("SELECT home,night,note,source FROM reservation_nights ORDER BY night").all<OwnerNight>(),
    db.prepare("SELECT i.id,i.name,i.email,i.details,b.snapshot,b.delivery,b.decision FROM reservation_requests b JOIN inquiries i ON i.id=b.inquiry_id ORDER BY i.created_at DESC")
      .all<{id:string;name:string;email:string;details:string;snapshot:string;decision:string;delivery:string}>(),
  ]);
  const choices=homes.flatMap(h=>{
    const row=records.find(r=>r.id===h.id);
    return row?[{id:h.id,name:homeSummary(h,row.data).name}]:[];
  });
  const diary:Diary={nights:blocks.results,requests:inbox.results.map(({details,snapshot,...row})=>{
    const record=JSON.parse(details);
    return {...row,phone:record.phone,message:record.message,quote:JSON.parse(snapshot)};
  })};
  return {...diary,homes:choices};
}
export async function GET(request:Request){
  try {
    await requireAdmin(request,["owner"]);
    return respond(await state());
  }catch(e){return adminError(e)}
}

export async function POST(request:Request){
  try {
    await requireAdmin(request,["owner"]);
    if(!request.headers.get("content-type")?.startsWith("application/json"))return respond({error:"Choose an action in Calendar."},415);
    const raw=await request.text();
    if(raw.length>18000)return respond({error:"Choose a smaller range."},413);
    let change:Change;
    try {change=JSON.parse(raw);if(!change || typeof change.id!=="string")throw Error()}
    catch{return respond({error:"Invalid calendar request."},400)}
    const current=await state();
    let after:Diary;
    try {after=resolveChange(current,current.homes.map(x=>x.id),change)}
    catch(e){return respond({error:(e as Error).message},409)}
    const db=database();
    const cmds:D1PreparedStatement[]=[];
    if(change.action==="book"||change.action==="decline"){
      cmds.push(db.prepare("UPDATE reservation_requests SET decision=? WHERE inquiry_id=? AND decision='pending'")
        .bind(change.action==="book"?"booked":"declined",change.id));
    }
    if(change.action==="free"){
      const remaining=new Set(after.nights.map(b=>b.home+":"+b.night));
      for(const b of current.nights)if(!remaining.has(b.home+":"+b.night)){
        cmds.push(db.prepare("DELETE FROM reservation_nights WHERE source='owner' AND home=? AND night=? AND note=?")
          .bind(b.home,b.night,b.note));
      }
    }else{
      // Read the decision in the same transaction as the unique home/night inserts.
      // The insert precedes the status transition, so a simultaneous decline cannot be overwritten.
      const writes=after.nights.slice(current.nights.length).map(b=>
        db.prepare("INSERT INTO reservation_nights(home,night,source,note) SELECT ?,?,?,? WHERE ?='owner' OR EXISTS(SELECT 1 FROM reservation_requests WHERE inquiry_id=? AND decision='pending')")
          .bind(b.home,b.night,b.source,b.note,b.source,b.source));
      cmds.unshift(...writes);
    }
    if(!cmds.length)return respond({error:"No personal blocks selected."},400);
    try{
      const results=await db.batch(cmds);
      if(results.some(x=>!x.meta.changes))return respond({error:"The calendar changed. Check the latest dates."},409);
    }catch{return respond({error:"The nights could not be reserved. Reload and check for conflicts."},409)}
    return respond(await state());
  }catch(e){return adminError(e)}
}

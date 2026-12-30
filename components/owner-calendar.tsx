"use client";

import { useEffect, useRef, useState } from "react";
import { localDay, night, flexible, type HomeRate } from "@/lib/stay";
import type { Change, Diary, PendingStay } from "@/lib/booking-calendar";
import { mockDiary, simulateChange } from "@/lib/review-diary";
import "./owner-calendar.css";

type CalendarData=Diary & {homes:HomeRate[]; mock?:boolean};
function Decision({row,homes,busy,onAction}:{
  row:PendingStay;homes:HomeRate[];busy:boolean;onAction:(change:Change)=>void;
}) {
  const q=row.quote;
  const choose=q.home==="many"||q.home==="any";
  const [selected,select]=useState<string[]>([]);
  return <article>
    <span>{row.decision} · {row.delivery==="email_failed"?"Email failed":row.delivery==="mock_accepted"?"Simulated mail":"Check delivery"}</span>
    <h3>{row.name}</h3>
    <p>{q.label} · {q.guests} {q.guests==="1"?"guest":"guests"}</p>
    <p>Check-in {q.arrival} · Check-out {q.departure}</p>
    {q.charges.map(line=><p key={line}>{line}</p>)}
    <p>{q.total?"Estimated total: "+q.total:flexible}</p>
    <p>{row.email} {row.phone}</p>
    {row.message && <p>{row.message}</p>}
    <small>Reference: {row.id}</small>
    {row.decision==="pending"&&<>
      {choose&&<fieldset><legend>{q.home==="many"?"Choose two or more homes":"Assign a home"}</legend>
        {homes.map(home=><label key={home.id}>
          <input type={q.home==="any"?"radio":"checkbox"} name={"assign-"+row.id}
            checked={selected.includes(home.id)} onChange={e=>select(q.home==="any"?[home.id]:e.currentTarget.checked?[...selected,home.id]:selected.filter(v=>v!==home.id))} />
          {home.name}
        </label>)}
      </fieldset>}
      <div className="diary-actions">
        <button disabled={busy} onClick={()=>onAction({id:row.id,action:"book",homes:choose?selected:[q.home],dates:[],note:""})}>Mark dates as booked</button>
        <button disabled={busy} onClick={()=>onAction({id:row.id,action:"decline",homes:[],dates:[],note:""})}>Decline</button>
      </div>
    </>}
  </article>;
}

export function OwnerCalendar(){
  const [data,setData]=useState<CalendarData>();
  const [home,setHome]=useState("*");
  const [month,setMonth]=useState(()=>localDay().slice(0,7)+"-01");
  const [selected,setSelected]=useState<string[]>([]);
  const [note,setNote]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const drag=useRef<{from:string;to:string;before:string[]}|null>(null);
  const working=useRef(false);
  const status=useRef<HTMLParagraphElement>(null);
  async function update(change?:Change){
    if(working.current)return;
    working.current=true;setBusy(true);setMessage("");
    try {
      let next: CalendarData;
      if(data?.mock){
        const diary=change?simulateChange(data.homes.map(h=>h.id),change):mockDiary();
        next={...data,...diary};
      } else {
        const res=await fetch("/api/admin/calendar",{cache:"no-store",...(change?{
          method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(change)
        }:{})});
        if(!res.ok)throw Error(((await res.json()) as {error?:string}).error||"Sign in as owner to see the calendar.");
        next=await res.json() as CalendarData;
        if(next.mock)next={...next,...mockDiary()};
      }
      setData(next);setSelected([]);setNote("");
      if(change)setMessage(({free:"Personal nights freed.",block:"Nights blocked.",decline:"Request declined. No email sent.",book:"Marked as booked. No email sent."})[change.action]);
    }catch(e){setMessage((e as Error).message||"Reload and check your calendar.")}
    finally{working.current=false;setBusy(false);if(change)status.current?.focus()}
  }
  useEffect(()=>{
    void update();
    const end=()=>{drag.current=null};
    window.addEventListener("pointerup",end);
    window.addEventListener("pointercancel",end);
    return ()=>{window.removeEventListener("pointerup",end);window.removeEventListener("pointercancel",end)};
  },[]);
  const monthDate=new Date(month);
  const next=new Date(Date.UTC(monthDate.getUTCFullYear(),monthDate.getUTCMonth()+1,1)).toISOString().slice(0,10);
  const count=(Date.parse(next)-Date.parse(month))/86400000;
  function toggle(day:string){
    setSelected(old=>old.includes(day)?old.filter(x=>x!==day):[...old,day]);
  }
  const rates=data?.homes||[];
  const targets=rates.filter(h=>home==="*"||home===h.id).map(h=>h.id);
  return <main className="owner-diary">
    <header>
      <a href="/admin">← Dashboard</a>
      <a href="/">Visitor view</a>
    </header>
    <h1>Owner’s calendar</h1>
    <p>Nevada City time. Select nights individually or drag across a range. Leave check-out free.</p>
    {data?.mock && <p className="diary-test">Private rehearsal. Blocks and test requests last only in this tab. Use invented notes. Nothing is sent.</p>}
    <p ref={status} tabIndex={-1} role="status">{message}</p>
    {!data ? <button disabled={busy} onClick={()=>update()}>{busy?"Loading…":"Reload"}</button> :
    <>
      <div className="diary-tools">
        <label>Home
          <select value={home} onChange={e=>{setHome(e.target.value);setSelected([]);setNote("")}}>
            <option value="*">All homes</option>
            {rates.map(h=><option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </label>
        <button disabled={busy} onClick={()=>update()}>Refresh</button>
      </div>
      <div className="diary-month">
        <button aria-label="Previous month" onClick={()=>setMonth(night(month,-1).slice(0,7)+"-01")}>‹</button>
        <h2 aria-live="polite">{monthDate.toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"})}</h2>
        <button aria-label="Next month" onClick={()=>setMonth(next)}>›</button>
      </div>
      <div className="diary-grid">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><b key={d}>{d}</b>)}
        {Array.from({length:count},(_,i)=>{
          const day=night(month,i);
          const flags=data.nights.filter(n=>n.night===day && targets.includes(n.home));
          const state=flags.length===0?"Free":flags.length<targets.length?"Some blocked":flags.some(n=>n.source!=="owner")?"Booked":"Blocked";
          const title=flags.map(b=>rates.find(h=>h.id===b.home)?.name+": "+(b.note||state)).join("; ");
          return <button key={day} aria-label={day+", "+state} title={title||day} data-date={day}
            style={i===0?{gridColumnStart:monthDate.getUTCDay()+1}:undefined}
            data-busy={flags.length>0} aria-pressed={selected.includes(day)}
            onPointerDown={e=>{
              if(e.button!==0 || e.pointerType==="touch")return;
              drag.current={from:day,to:day,before:selected};
              if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onPointerEnter={()=>{
              const span=drag.current;
              if(!span)return;
              span.to=day;
              const [a,b]=[span.from,day].sort();
              const range=Array.from({length:count},(_,n)=>night(month,n)).filter(d=>d>=a&&d<=b);
              setSelected([...new Set([...span.before,...range])]);
            }}
            onClick={e=>{if(!e.detail||!drag.current||drag.current.from===drag.current.to)toggle(day)}}>
            {i+1}<span>{state}</span>
          </button>
        })}
      </div>
      <p>Striped nights have a block. Choose a single home to check its availability.</p>
      <p aria-live="polite">{selected.length} selected {selected.length===1?"night":"nights"} · {selected.slice().sort().join(", ")}</p>
      {data.nights.filter(b=>b.note&&targets.includes(b.home)&&selected.includes(b.night)).map(b=>
        <p key={b.night+b.home}>{b.night} · {rates.find(h=>h.id===b.home)?.name}: {b.note}</p>)}
      <label>Private note (optional)<input value={note} maxLength={300} onChange={e=>setNote(e.target.value)}/></label>
      <div className="diary-actions">
        {(["block","free"] as const).map(action=><button key={action} disabled={!selected.length||busy}
          onClick={()=>update({id:"",action,dates:selected,homes:targets,note})}>{action==="block"?"Block nights":"Free nights"}</button>)}
        <button disabled={!selected.length||busy} onClick={()=>setSelected([])}>Clear selection</button>
      </div>
      <h2>Stay requests</h2>
      {!data.requests.length&&<p>There are no requests to review.</p>}
      {data.requests.map(row=><Decision key={row.id} row={row} homes={rates} busy={busy} onAction={v=>update(v)}/>)}
    </>}
  </main>;
}

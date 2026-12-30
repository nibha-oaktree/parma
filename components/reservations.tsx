"use client";
import { useEffect, useRef, useState } from "react";
import { mockDiary, simulateRequest } from "@/lib/review-diary";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { disclaimer, flexible, freeHomes, guestIssues, night, quoteStay, type Availability, type Guest, type Issue, type Quote, type Stay } from "@/lib/stay";
import "./reservations.css";

const initial: Stay = {home:"any",arrival:"",departure:"",guests:""};
const empty: Guest = {first:"",last:"",phone:"",email:"",comments:""};
const labels = [
  ["first","First name","given-name"],["last","Last name","family-name"],
  ["email","Email","email"],["phone","Phone with country code","tel"],
] as const;
const dateText=(key:string)=>new Date(key).toLocaleDateString("en-US",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"});

function Month({data,value,onChange}:{data:Availability;value:Stay;onChange:(patch:Partial<Stay>)=>void}) {
  const start=data.today.slice(0,7)+"-01";
  const [month,move]=useState(start);
  const d=new Date(month);
  const first=d.getUTCDay();
  const after=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)).toISOString().slice(0,10);
  const before=night(month,-1).slice(0,7)+"-01";
  const length=(Date.parse(after)-Date.parse(month))/86400000;
  const leaving=!!value.arrival&&!value.departure;
  return (
    <div className="stay-month">
      <div>
        <button type="button" aria-label="Previous month" disabled={month<=start} onClick={()=>move(before)}><ChevronLeft size={18}/></button>
        <strong aria-live="polite">{d.toLocaleDateString("en-US",{timeZone:"UTC",month:"long",year:"numeric"})}</strong>
        <button type="button" aria-label="Next month" onClick={()=>move(after)}><ChevronRight size={18}/></button>
      </div>
      <div className="stay-days">
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map(day=><span key={day}>{day}</span>)}
        {Array.from({length},(_,i)=>{
          const day=night(month,i);
          const free=(a:string,b:string)=>freeHomes(data,value.home,a,b).length>=(value.home==="many"?2:1);
          const blocked=day<data.today||!free(day,night(day,1));
          const checkout=leaving && day>value.arrival && free(value.arrival,day);
          const selected=[value.arrival,value.departure].includes(day);
          const disabled=blocked&&!checkout;
          return <button key={day} type="button" style={i===0?{gridColumnStart:first+1}:undefined}
            aria-pressed={selected} disabled={disabled}
            aria-label={dateText(day)+(disabled?", unavailable":checkout?", check-out":", check-in")}
            className={day>value.arrival && day<value.departure?"stay-between":""}
            onClick={()=>onChange(checkout?{departure:day}:{arrival:day,departure:""})}>{i+1}</button>
        })}
      </div>
      <p aria-live="polite">{leaving?"Choose check-out.":"Choose check-in."} Times are local to Nevada City.</p>
    </div>
  );
}

function Summary({quote:q}:{quote:Quote}) {
  return <section className="stay-recap" aria-label="Stay summary">
    <h3>{q.label}</h3>
    <p>{dateText(q.arrival)} – {dateText(q.departure)}</p>
    <p>{q.nights} {q.nights===1?"night":"nights"} · {q.guests} {q.guests==="1"?"guest":"guests"}</p>
    {q.charges.map(x=><p key={x}>{x}</p>)}
    {q.total?<strong>Estimated total: {q.total}</strong>:<p>{flexible}</p>}
  </section>;
}

export function Reservations() {
  const modal=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLElement|null>(null);
  const locked=useRef(false);
  const [data,setData]=useState<Availability>();
  const [stay,setStay]=useState(initial);
  const [guest,setGuest]=useState(empty);
  const [errors,setErrors]=useState<Issue>({});
  const [quote,setQuote]=useState<Quote>();
  const [reference,setReference]=useState("");
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  const token=useRef("");
  const [active,setActive]=useState(false);
  useEffect(()=>{
    const pop=(event:Event)=>{
      trigger.current=(event as CustomEvent<HTMLElement>).detail;
      modal.current?.showModal();
      setActive(true);
    };
    window.addEventListener("plan-stay",pop);
    return ()=>window.removeEventListener("plan-stay",pop);
  },[]);
  useEffect(()=>{
    if(!active)return;
    const controller=new AbortController();
    fetch("/api/reservations",{signal:controller.signal,cache:"no-store"}).then(async r=>{
      if(!r.ok)throw Error();
      const current=await r.json() as Availability;
      if(!current.homes?.length)throw Error();
      if(current.mock)current.unavailable=mockDiary().nights.map(({home,night})=>({home,date:night}));
      setData(current);
    }).catch(()=>{if(!controller.signal.aborted)setNotice("The calendar is unavailable. Please get in touch.")});
    return ()=>controller.abort();
  },[active]);
  useEffect(()=>{
    if(active){
      modal.current?.scrollTo(0,0);
      modal.current?.querySelector<HTMLElement>("h2")?.focus();
    }
  },[active,quote,reference]);
  function edit(patch:Partial<Stay>){
    setStay({...stay,...patch});setErrors({});setNotice("");
  }
  function error(field:keyof Issue) {
    return errors[field] && <span id={"stay-"+field} role="alert">{errors[field]}</span>;
  }
  function showIssues(messages:Issue) {
    setErrors(messages);
    const first = Array.from(modal.current?.querySelectorAll("[name]") || [])
      .find(control=>messages[control.getAttribute("name") as keyof Issue]);
    if (first instanceof HTMLInputElement || first instanceof HTMLSelectElement || first instanceof HTMLTextAreaElement) first.focus();
  }
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!data || locked.current)return;
    if(quote){
      const issues=guestIssues(guest);
      if(Object.keys(issues).length)return showIssues(issues);
    }else{
      const {errors}=quoteStay(data,stay);
      if(Object.keys(errors).length)return showIssues(errors);
    }
    locked.current=true;setBusy(true);setNotice("");setErrors({});
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),18000);
    try {
      if(data.mock){
        const fresh={...data,unavailable:mockDiary().nights.map(({home,night})=>({home,date:night}))};
        const test=quoteStay(fresh,stay);
        if(!test.quote){setData(fresh);setQuote(undefined);showIssues(test.errors);return}
      }
      const action=quote?"request":"quote";
      const response=await fetch("/api/reservations",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action,...stay,...(quote?{...(data.mock?{}:guest),token:token.current}:{})}),
        signal:controller.signal
      });
      const r=await response.json() as {errors?:Issue;error?:string;quote?:Quote;reference?:string;notice?:string};
      if(r.errors){
        if(r.errors.arrival||r.errors.departure||r.errors.home||r.errors.guests)setQuote(undefined);
        showIssues(r.errors);
      }else if(!response.ok || !r.quote){
        setNotice(r.error||"Please check your dates and try again.");
      }else if(!quote){
        token.current=crypto.randomUUID();
        setQuote(r.quote);
      }else if(r.reference){
        setQuote(r.quote);
        if(data.mock)simulateRequest(r.quote,r.reference);
        setReference(r.reference);
        setNotice(r.notice||"PARMA will reply to your request.");
        setGuest(empty);
      }else setNotice("Please get in touch before sending another request.");
    }catch{
      setNotice("We couldn't confirm that step. Try again here or get in touch before sending another request.");
    }finally{
      clearTimeout(timeout);setBusy(false);locked.current=false;
    }
  }
  function close(){
    modal.current?.close();
  }
  const rule=data?.homes.find(h=>h.id===stay.home);
  return <dialog id="reservations" className="stay-window" aria-labelledby="stay-heading" ref={modal}
    onClick={e=>{if(e.target===e.currentTarget)close()}}
    onKeyDown={e=>{
      if(e.key!=="Tab")return;
      const items=e.currentTarget.querySelectorAll("button:not(:disabled),input:not(:disabled),textarea,select,a[href]");
      const first=items[0] as HTMLButtonElement;
      const last=items[items.length-1] as HTMLButtonElement;
      if(e.shiftKey && (document.activeElement===first || document.activeElement?.tagName==="H2")){
        e.preventDefault();last?.focus();
      } else if(!e.shiftKey && document.activeElement===last) {
        e.preventDefault();first?.focus();
      }
    }}
    onClose={()=>{
      setActive(false);trigger.current?.focus();
      if(reference){setReference("");setStay(initial);setQuote(undefined);setNotice("")}
    }}>
    <div className="stay-panel">
      <button type="button" className="stay-dismiss" onClick={close} aria-label="Close reservations"><X aria-hidden="true" /></button>
      <h2 tabIndex={-1} id="stay-heading">{reference?"Request sent":quote?"Your request":"Plan your stay"}</h2>
      <p className="stay-rule">{disclaimer}</p>
      {data?.mock && <p className="stay-test">Private test only. No real availability, email or reservation. Use invented details.</p>}
      {notice && <p role="status">{notice} {!reference&&<a href="/contact">Get in touch</a>}</p>}
      {reference && quote ? <>
        <p className="stay-number">Reference: <strong>{reference}</strong></p>
        <Summary quote={quote} />
        {data?.mock && <p><a href="/admin/calendar">Review this test request in Calendar</a></p>}
        <button type="button" className="estate-action" onClick={close}>Done</button>
      </> : !data ? !notice && <p role="status">Checking the calendar…</p> :
      <form onSubmit={submit} noValidate>
        {quote ? <>
          <Summary quote={quote} />
          <button type="button" className="stay-back" disabled={busy} onClick={()=>{setQuote(undefined);setErrors({});setNotice("")}}>Change dates or home</button>
          <div className="stay-fields">
            {labels.map(([key,label,autocomplete])=><label key={key}>{label}
              <input name={key} required type={key==="phone"?"tel":key==="email"?"email":"text"} autoComplete={autocomplete}
                value={guest[key]} onChange={e=>setGuest({...guest,[key]:e.target.value})}
                aria-invalid={!!errors[key]} aria-describedby={errors[key]?"stay-"+key:undefined} />
              {error(key)}
            </label>)}
          </div>
          <label>Comments (optional)
            <textarea rows={3} name="comments" maxLength={2500} value={guest.comments}
              onChange={e=>setGuest({...guest,comments:e.target.value})} />{error("comments")}
          </label>
          <p className="stay-policy">See how we use your details in our <a href="/privacy">privacy policy</a>.</p>
        </> : <>
          <p>{data.open?"Choose your dates and send a request. We'll reply to confirm.":"PARMA is not taking stays at the moment. Send us your dates and we'll reply about what may be possible."}</p>
          <div className="stay-fields">
            <label>Home<select name="home" value={stay.home} onChange={e=>edit({home:e.target.value,arrival:"",departure:""})}>
              <option value="any">No preference</option>
              {data.homes.map(h=><option key={h.id} value={h.id}>{h.name}</option>)}
              <option value="many">More than one home</option>
            </select>{error("home")}</label>
            <label>Guests<input type="number" min="1" step="1" name="guests" inputMode="numeric" value={stay.guests}
              onChange={e=>edit({guests:e.target.value})} aria-invalid={!!errors.guests} aria-describedby="stay-guests" />{error("guests")}</label>
          </div>
          {rule?.minimum && <p>Minimum stay: {rule.minimum} nights</p>}
          {rule?.maximum && <p>Maximum guests: {rule.maximum}</p>}
          <div className="stay-fields">
            <label>Check-in<input type="date" name="arrival" min={data.today} required value={stay.arrival}
              aria-invalid={!!errors.arrival} aria-describedby="stay-arrival" onChange={e=>edit({arrival:e.target.value})}/>{error("arrival")}</label>
            <label>Check-out<input type="date" name="departure" min={stay.arrival?night(stay.arrival,1):data.today} required value={stay.departure}
              aria-invalid={!!errors.departure} aria-describedby="stay-departure" onChange={e=>edit({departure:e.target.value})}/>{error("departure")}</label>
          </div>
          <Month data={data} value={stay} onChange={edit}/>
        </>}
        <button className="estate-action" type="submit" disabled={busy}>{busy?"Checking…":quote?"Send request":"Continue"}</button>
      </form>}
    </div>
  </dialog>;
}

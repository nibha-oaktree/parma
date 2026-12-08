"use client";
import { useEffect, useRef, useState } from 'react';
import Link from '@/components/site-link';
import { SiteImage } from '@/components/site-image';
import { homepageDefault, isStock, type ContentData } from '@/lib/cms-shared';
/** Silent ambient film with an accessible stop control and a no-media fallback. */
export function CinematicHero({data:d}:{data:ContentData}){
 const video=useRef<HTMLVideoElement>(null);const [playing,setPlaying]=useState(false),[failed,setFailed]=useState(false);
 const source=String(d.heroVideo||''),selectedImage=String(d.heroImage||'');
 // Older saved CMS records can predate the approved homepage photograph.
 const image=selectedImage.trim()?selectedImage:String(homepageDefault.heroImage||'');const poster=image&&!isStock(image)?image:'';
 useEffect(()=>{const player=video.current;if(!source||!player)return;const query=window.matchMedia('(prefers-reduced-motion: reduce)');const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
 const sync=()=>{if(query.matches||connection?.saveData){player.pause();return}player.play().catch(()=>setPlaying(false))};sync();query.addEventListener('change',sync);return()=>{query.removeEventListener('change',sync);player.pause()}},[source]);
 async function toggle(){const player=video.current;if(!player)return;if(player.paused){try{await player.play()}catch{setFailed(true)}}else player.pause()}
 return <section className={`home-hero creative-hero cinematic-hero ${poster?'has-estate-image':''}`}>
 <div className="cinematic-media" aria-hidden="true">{poster&&<SiteImage className="hero-image" src={poster} alt="" fetchPriority="high"/>}{source&&!failed&&<video ref={video} src={source} poster={poster||undefined} muted loop playsInline preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>{setFailed(true);setPlaying(false)}}/>}{!poster&&(!source||failed)&&<div className="cinematic-study"><div/><div/><div/></div>}</div>
 <div className="cinematic-shade"/>
 <div className="cinematic-location">SIERRA NEVADA FOOTHILLS, CALIFORNIA</div>
 <div className="creative-hero-copy"><span className="creative-kicker">{String(d.positioning)}</span><h1>{String(d.headline)}</h1><p>{String(d.subtitle)}</p><div className="creative-actions"><Link className="film-button" href={String(d.primaryUrl)}>{String(d.primaryLabel)}</Link><Link className="film-button film-button-quiet" href={String(d.secondaryUrl)}>{String(d.secondaryLabel)}</Link></div></div>
 <div className="cinematic-bottom"><Link href="#introduction">Follow your curiosity</Link>{source&&!failed?<button type="button" className="film-control" onClick={toggle} aria-label={playing?'Pause background film':'Play background film'}>{playing?'Pause film':'Play film'}</button>:<span>{failed?'Estate film unavailable.':'Estate film forthcoming.'}</span>}</div>
 </section>
}

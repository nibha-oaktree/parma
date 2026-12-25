"use client";
import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import "./seasons.css";

const photographs = {
  snow: "Dogs bounding down a snowy hillside with a glimpse of water through the trees",
  water: "An evergreen beside the water with a thick coat of snow on its branches",
  trees: "Dark tree trunks beneath a canopy of snow with an untouched clearing below",
  run: "A dark dog running through deep snow beneath bare trees",
  kitchen: "A woman working at a kitchen counter with small cups laid out in front of her",
  friends: "Three friends sitting close together on a sofa in the lamplight",
  spring: "A shallow stream running among pale stones under the trees",
  bird: "A green parrot perched on a fence post against a clear blue sky",
  summer: "Two friends drifting on a bright green float between boulders",
  autumn: "A green parrot perched among crimson leaves",
  leaves: "A green parrot among scarlet maple leaves in bright sunlight",
  gathering: "A small group sitting together on a blanket beneath trees",
  founder: "A woman with a green parrot close to her face against a blue sky",
  estate: "Evergreen trees reflected in the still water of a forest lake",
  house: "Snow lying deep beside a house and a bare tree",
  lake: "Water edged with snow, a wooded bank receding into mist",
};
type Slot = keyof typeof photographs;

export function SeasonalImage({slot,priority=false,sizes="(max-width: 700px) 100vw, 55vw"}:{
  slot: Slot; priority?: boolean; sizes?: string;
}) {
  const url = "/_review/seasons/" + slot;
  return <picture className="season-print">
    {/* Native sources stay on the review origin, outside image optimization caches. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={url+"-1200.webp"} srcSet={`${url}-640.webp 640w, ${url}-1200.webp 1200w, ${url}-2200.webp 2200w`}
      sizes={sizes} alt={photographs[slot]} loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"} decoding="async" />
  </picture>;
}

const winter: Slot[] = ["snow","trees","lake","run"];

export function SeasonalCover() {
  const [frame,setFrame] = useState(0);
  const move = (step: number) => setFrame(i=>(i+step+winter.length)%winter.length);
  return <section className="snow-cover" aria-label="A White Christmas at PARMA">
    <div key={frame} className="snow-frame"><SeasonalImage slot={winter[frame]} priority sizes="100vw" /></div>
    <div className="snow-title">
      <p className="folio-note"><span aria-hidden="true">✳</span> Winter at the estate</p>
      <h1>A White Christmas<br/><em>at PARMA</em></h1>
      <a href="#seasons" className="snow-action">Explore the seasons <ArrowDown aria-hidden="true" size={17}/></a>
    </div>
    <div className="snow-foot">
      <a href="#winter-letter" aria-label="Continue to First tracks" className="snow-scroll"><span/>Scroll to discover</a>
      <div className="snow-control">
        <span aria-live="polite" aria-atomic="true">0{frame+1} <i/> 04<span className="sr-only"> {photographs[winter[frame]]}</span></span>
        <button type="button" onClick={()=>move(-1)} aria-label="Previous winter photograph"><ArrowLeft size={21} strokeWidth={1.4}/></button>
        <button type="button" onClick={()=>move(1)} aria-label="Next winter photograph"><ArrowRight size={21} strokeWidth={1.4}/></button>
      </div>
    </div>
  </section>;
}

const seasons = [
  {name:"Winter", images:["snow","water","friends"], captions:["The first ones outside","Snow down to the waterline","Room on the sofa"]},
  {name:"Spring", images:["spring","bird"], captions:["Along the creek","On the fence post"]},
  {name:"Summer", images:["summer","gathering"], captions:["Adrift between the rocks","An afternoon together"]},
  {name:"Autumn", images:["autumn","leaves"], captions:["Green against crimson","A canopy of red"]},
] satisfies {name:string;images:Slot[];captions:string[]}[];

export function Album() {
  const [season,setSeason] = useState(0);
  const [index,setIndex] = useState(0);
  const album = seasons[season];
  const dialog = useRef<HTMLDialogElement>(null);
  function step(by:number) {
    setIndex(i=>(i+by+album.images.length)%album.images.length);
  }
  return <div className="album">
    <div className="album-switch" role="group" aria-label="Choose a season">
      {seasons.map(({name},i)=><button key={name} type="button" aria-pressed={i===season}
        onClick={()=>{setIndex(0);setSeason(i)}}>{name}</button>)}
    </div>
    <div className="album-spread" key={album.name} aria-live="polite">
      {album.images.map((slot,i)=><figure key={slot}>
        <button type="button" aria-label={"Enlarge "+album.captions[i]} onClick={()=>{setIndex(i);dialog.current?.showModal()}}>
          <SeasonalImage slot={slot} /><Plus aria-hidden="true" size={24}/>
        </button>
        <figcaption>{album.captions[i]}</figcaption>
      </figure>)}
    </div>
    <dialog className="season-viewer" aria-label="Photograph viewer" ref={dialog} onKeyDown={e=>{
      if(e.key==="ArrowLeft")step(-1);
      if(e.key==="ArrowRight")step(1);
    }}>
      <button type="button" className="season-close" aria-label="Close photograph" onClick={()=>dialog.current?.close()}><X/></button>
      <SeasonalImage slot={album.images[index]} sizes="100vw" />
      <div>
        <button type="button" onClick={()=>step(-1)} aria-label="Previous photograph"><ArrowLeft/></button>
        <span aria-live="polite">{album.captions[index]}</span>
        <button type="button" onClick={()=>step(1)} aria-label="Next photograph"><ArrowRight/></button>
      </div>
    </dialog>
  </div>;
}

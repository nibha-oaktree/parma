import { ArrowUpRight } from "lucide-react";
import { guideUrls, localIdeas, type GuideURL } from "@/lib/nearby-guide";

function Outside({ href, children }: { href: GuideURL; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight size={15} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function NearbyGuide() {
  return (
    <>
      <section id="hidden-gems" className="nearby-guide" aria-labelledby="hidden-heading">
        <div className="estate-width">
          <h2 id="hidden-heading">Hidden gems nearby</h2>
          <p>The rivers, lakes and trails people come here for.</p>
          <div className="guide-grid gems-grid">
            <div>
              <h3>Lakes</h3>
              <dl>
                <dt><Outside href={guideUrls.reservoir}>New Bullards Bar Reservoir</Outside></dt>
                <dd>
                  Paddle the coves in summer, or try wakeboarding and waterskiing.
                  Every motorized boat needs a mussel screening before launch.{" "}
                  <Outside href={guideUrls.marina}>Emerald Cove Marina</Outside> rents ski boats,
                  wake boats, pontoons and houseboats.
                </dd>
                <dt><Outside href={guideUrls.scotts}>Scotts Flat Lake</Outside></dt>
                <dd>
                  Bring a picnic or a paddleboard. Day use is first come, first served from dawn to dusk.
                  Summer weekends fill quickly. No Jet Skis. Motorized boats need quarantine or approved
                  decontamination before launch.
                </dd>
              </dl>
            </div>
            <div>
              <h3>River spots</h3>
              <p className="river-note">The South Yuba and its forks can run high, fast and cold, especially in spring. Check conditions before you go. There is little or no cell service in the canyon.</p>
              <dl>
                <dt>Oregon Creek Day Use Area</dt>
                <dd>
                  Oregon Creek meets the Middle Yuba at Highway 49. The listed season is May 1 to November 1.
                  Parking often fills by 9 a.m. Bring drinking water and plan for no restrooms.
                </dd>
                <dt><Outside href={guideUrls.hoyt}>Hoyt's Crossing</Outside></dt>
                <dd>
                  Walk about three quarters of a mile each way from the Highway 49 bridge to the pools.
                  The main beach is clothing-optional. Leash dogs. No glass or alcohol.
                </dd>
                <dt><Outside href={guideUrls.river}>Edwards Crossing</Outside></dt>
                <dd>
                  The historic one-lane bridge has a 4-ton limit. Avoid it with an RV or trailer.
                  Check with Nevada County for bridge work and closures before you go.
                </dd>
                <dt><Outside href={guideUrls.river}>Purdon Crossing</Outside></dt>
                <dd>
                  Riverside paths follow the South Yuba beside the 1895 truss bridge.
                  Check road and bridge status before you go.
                </dd>
              </dl>
            </div>
            <div>
              <h3>Trails</h3>
              <dl>
                <dt>Independence Trail</dt>
                <dd>
                  Partly closed. Call State Parks before you go: (530) 273-3884.
                  The western section has been closed since the 2020 Jones Fire. A damaged flume bridge
                  lies about a quarter mile from the eastern entrance.
                </dd>
              </dl>
            </div>
          </div>
          <p className="guide-check">Access checked December 2026</p>
        </div>
      </section>
      <section className="nearby-guide local-guide" aria-labelledby="local-heading">
        <div className="estate-width">
          <h2 id="local-heading">Things to do nearby</h2>
          <p>Ideas for every season around Nevada City. These places and events are not run by PARMA.</p>
          <div className="guide-grid">
            {localIdeas.map(({ title, ideas }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {ideas.map(({ label, href, detail }) => (
                    <li key={label}>
                      {href ? <Outside href={href}>{label}</Outside> : label}
                      {detail && " " + detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="guide-calendar">
            <Outside href={guideUrls.calendar}>See what's on: Nevada City Chamber calendar</Outside>
          </div>
        </div>
      </section>
    </>
  );
}

import { Button } from "@/components/site-sections";
export default function NotFound() {
  return (
    <section className="not-found">
      <div className="legal-banner" />
      <span className="eyebrow">A LITTLE OFF THE PATH / 404</span>
      <h1>
        Let’s find
        <br />
        your way back.
      </h1>
      <p>
        This page isn’t part of the estate. There’s still plenty to explore.
      </p>
      <Button href="/">Return to PARMA by Nibha</Button>
    </section>
  );
}

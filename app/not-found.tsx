import { Button } from "@/components/site-sections";
export default function NotFound() {
  return (
    <section className="not-found">
      <div className="legal-banner" />
      <span className="eyebrow">A LITTLE OFF THE PATH / 404</span>
      <h1>Page not found</h1>
      <p>This address does not match a page at PARMA.</p>
      <Button href="/">Return to Home</Button>
    </section>
  );
}

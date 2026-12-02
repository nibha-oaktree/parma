import { BRAND_NAME } from "@/lib/brand";
export function BrandMark({ name = BRAND_NAME }: { name?: string }) {
  if (name !== BRAND_NAME) return <span className="brand-custom">{name}</span>;
  return (
    <span className="brand-lockup" role="img" aria-label={BRAND_NAME}>
      <span className="brand-primary" aria-hidden="true">PARMA</span>
      <span className="brand-signature" aria-hidden="true">by Nibha</span>
    </span>
  );
}

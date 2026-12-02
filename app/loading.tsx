import { BrandMark } from "@/components/brand-mark";

export default function Loading() {
  return (
    <div className="loading-mark" role="status" aria-label="Loading PARMA by Nibha">
      <BrandMark /><span className="eyebrow">A MOMENT OF STILLNESS…</span>
    </div>
  );
}

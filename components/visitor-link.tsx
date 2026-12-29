import type { ReactNode } from "react";
import { isFinished } from "@/lib/visitor-pages";

export function VisitorLink({ href, className, children, onClick }: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (!isFinished(href)) {
    return <span className={["estate-pending", className].filter(Boolean).join(" ")}
      role="group" aria-disabled="true">{children}<span className="estate-sr-only"> coming soon</span></span>;
  }
  return <a href={href} className={className} onClick={onClick}>{children}</a>;
}

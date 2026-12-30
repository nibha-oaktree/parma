"use client";
import type { ReactNode } from "react";
import { isFinished } from "@/lib/visitor-pages";

export function VisitorLink({ href, className, children, onClick }: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (href === "#reservations") {
    return <button type="button" aria-haspopup="dialog" aria-controls="reservations"
      className={className || "estate-action"} onClick={event => {
        const source=event.currentTarget;
        onClick?.();
        window.dispatchEvent(new CustomEvent("plan-stay",{detail:source}));
      }}>{children}</button>;
  }
  if (!isFinished(href)) {
    return <span className={["estate-pending", className].filter(Boolean).join(" ")}
      role="group" aria-disabled="true">{children}<span className="estate-sr-only"> coming soon</span></span>;
  }
  return <a href={href} className={className} onClick={onClick}>{children}</a>;
}

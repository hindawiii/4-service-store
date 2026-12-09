import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

/** RTL back link: arrow points right (toward the start), with a 40px touch target. */
export function BackLink({ to, children }: { to: NonNullable<LinkProps["to"]>; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border/70 bg-card/50 px-3 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-primary"
    >
      <ArrowRight className="size-4 shrink-0" strokeWidth={1.75} />
      {children}
    </Link>
  );
}

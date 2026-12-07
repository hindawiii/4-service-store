import { Link } from "@tanstack/react-router";
import { ArrowUpLeft, BookOpen, ShoppingCart } from "lucide-react";
import { ServiceIcon } from "./ServiceIcon";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to="/services/$id"
      params={{ id: service.id }}
      className="surface-card group relative flex flex-col gap-3 rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1 hover:glow-ring sm:gap-4 sm:p-5"
    >
      {service.featured ? (
        <span className="absolute left-4 top-4 rounded-chip bg-accent/15 px-2.5 py-1 text-[11px] font-medium text-accent">
          الأكثر طلباً
        </span>
      ) : null}
      <span className="flex size-12 items-center justify-center rounded-panel bg-primary/10 text-primary">
        <ServiceIcon name={service.icon} className="size-6" />
      </span>
      <div className="space-y-1">
        <h3 className="text-base font-bold leading-snug text-card-foreground">{service.name}</h3>
        <p className="text-sm text-muted-foreground">{service.short}</p>
      </div>
      <div className="mt-auto border-t border-border pt-3 sm:pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {service.price > 0 ? (
            <span className="text-lg font-bold text-primary">${service.price}</span>
          ) : (
            <span className="rounded-chip bg-accent/15 px-2.5 py-1 text-xs font-bold text-accent">
              دليل تقني مجاني
            </span>
          )}
          <span className="flex items-center gap-1 rounded-chip border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors group-hover:bg-primary/20">
            {service.price > 0 ? (
              <ShoppingCart className="size-3.5" strokeWidth={1.5} />
            ) : (
              <BookOpen className="size-3.5" strokeWidth={1.5} />
            )}
            {service.price > 0 ? "اطلب" : "تصفح الدليل"}
            <ArrowUpLeft className="size-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
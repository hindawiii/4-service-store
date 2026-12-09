import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ShieldCheck, ShoppingCart, User } from "lucide-react";
import { ServiceCard } from "./ServiceCard";
import { ServiceIcon } from "./ServiceIcon";
import { useIsAdmin } from "@/hooks/useIsAdmin";
import { CATEGORIES, type Service, type ServiceCategory } from "@/data/services";
import logoIcon from "@/assets/logo-icon.png";

const GUIDE_HUBS = [
  { to: "/resources", label: "مصادر التعلم", icon: "BookOpen", cats: ["course"], hint: "البرمجة والتصميم واللغات" },
  { to: "/media-guide", label: "منصات الأنمي والألعاب", icon: "Tv", cats: ["anime", "games"], hint: "الرسمية والقانونية والتحذيرات" },
  { to: "/emulators", label: "المحاكيات وفحص التوافق", icon: "Gamepad2", cats: ["games"], hint: "أي محاكي يناسب جهازك" },
  { to: "/local-ai", label: "الذكاء الاصطناعي المحلي", icon: "Bot", cats: ["ai"], hint: "هل يشغّل جهازك الموديل؟" },
  { to: "/operating-systems", label: "ويندوز ولينكس", icon: "Laptop", cats: ["software"], hint: "مقارنة الأنظمة" },
  { to: "/system-tools", label: "التعريفات وأدوات الحرق", icon: "Wrench", cats: ["software"], hint: "حزم التشغيل والضغط" },
  { to: "/phones", label: "صيانة الهواتف", icon: "Smartphone", cats: ["phones"], hint: "الشركات وأدوات التفليش" },
] as const satisfies readonly { to: string; label: string; icon: string; cats: readonly ServiceCategory[]; hint: string }[];

export function ServicesExplorer({
  services,
  initialCategory,
}: {
  services: Service[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategory | "all">(
    CATEGORIES.some((c) => c.id === initialCategory) ? (initialCategory as ServiceCategory) : "all",
  );
  const { data: isAdmin } = useIsAdmin();

  const results = useMemo(() => {
    const q = query.trim();
    return services.filter(
      (s) =>
        (category === "all" || s.category === category) &&
        (q === "" || s.name.includes(q) || s.short.includes(q) || s.description.includes(q)),
    );
  }, [query, category, services]);

  return (
    <div dir="rtl" className="min-h-screen bg-background pb-16">
      <header className="hero-surface border-b border-border">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-6">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="inservice — الرئيسية" className="shrink-0">
              <img src={logoIcon} alt="شعار inservice" width={48} height={48} className="size-12" />
            </Link>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                strokeWidth={1.5}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="البحث في الخدمات..."
                className="h-12 w-full rounded-panel border border-border bg-card/70 pr-12 pl-4 text-sm text-foreground outline-none backdrop-blur placeholder:text-muted-foreground focus:border-primary/60"
              />
            </div>
            <Link
              to="/cart"
              aria-label="سلة المشتريات"
              className="flex size-12 shrink-0 items-center justify-center rounded-panel border border-border bg-card/70 text-foreground backdrop-blur transition-colors hover:text-primary"
            >
              <ShoppingCart className="size-5" strokeWidth={1.5} />
            </Link>
            <Link
              to="/orders"
              aria-label="طلباتي"
              className="flex size-12 shrink-0 items-center justify-center rounded-panel border border-border bg-card/70 text-foreground backdrop-blur transition-colors hover:text-primary"
            >
              <User className="size-5" strokeWidth={1.5} />
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                aria-label="لوحة التحكم"
                className="flex size-12 shrink-0 items-center justify-center rounded-panel border border-border bg-card/70 text-primary backdrop-blur transition-colors hover:text-primary"
              >
                <ShieldCheck className="size-5" strokeWidth={1.5} />
              </Link>
            )}
          </div>

          <div className="mt-8 space-y-2">
            <h1 className="text-[clamp(1.5rem,1.1rem+2vw,2.25rem)] font-extrabold text-foreground">
              مرحباً! اكتشف خدماتنا الرقمية
            </h1>
            <p className="text-sm text-muted-foreground">
              تثبيت أنظمة، اشتراكات ذكاء اصطناعي، دعم فني، ودورات مميزة — بأسعار مناسبة وتنفيذ سريع.
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <div className="-mx-4 snap-x overflow-x-auto overscroll-x-contain px-4 py-5 [scrollbar-width:none]">
          <div className="flex w-max gap-2">
            {CATEGORIES.map((c) => {
              const active = c.id === category;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={
                    "flex snap-start items-center gap-2 rounded-panel border px-4 py-2.5 text-sm transition-colors " +
                    (active
                      ? "border-primary/50 bg-primary/15 text-primary"
                      : "border-border bg-card/50 text-muted-foreground backdrop-blur hover:text-foreground")
                  }
                >
                  <ServiceIcon name={c.icon} className="size-4" />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {(() => {
          const hubs = GUIDE_HUBS.filter((h) => category === "all" || (h.cats as readonly string[]).includes(category));
          if (hubs.length === 0) return null;
          return (
            <nav aria-label="الأدلة والمراكز المعرفية" className="mb-4">
              <p className="mb-2 text-xs font-medium text-muted-foreground">الأدلة والمراكز المعرفية</p>
              <div className="-mx-4 overflow-x-auto px-4 pb-1">
                <div className="flex w-max gap-2">
                  {hubs.map((h) => (
                    <Link
                      key={h.to}
                      to={h.to}
                      title={h.hint}
                      className="flex items-center gap-2 rounded-chip border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      <ServiceIcon name={h.icon} className="size-4" />
                      {h.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          );
        })()}
        {results.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            لا توجد خدمات مطابقة لبحثك.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-6 sm:gap-4 md:grid-cols-3 lg:gap-6 xl:grid-cols-4 max-md:[&>*:last-child:nth-child(odd)]:col-span-2">
            {results.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
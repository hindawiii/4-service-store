import { createFileRoute } from "@tanstack/react-router";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";
import { listServices } from "@/lib/services.functions";

export const Route = createFileRoute("/services/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } =>
    typeof search["category"] === "string" ? { category: search["category"] } : {},
  loader: () => listServices(),
  head: () => ({
    meta: [
      { title: "الخدمات | inservice" },
      {
        name: "description",
        content: "تصفح جميع الخدمات الرقمية: برامج وأنظمة، ذكاء اصطناعي، دعم فني، ودورات مميزة.",
      },
      { property: "og:title", content: "الخدمات | inservice" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content: "تصفح جميع الخدمات الرقمية وابحث عن ما يناسبك بسعر مناسب.",
      },
    ],
  }),
  errorComponent: () => (
    <p className="p-10 text-center text-sm text-muted-foreground">تعذّر تحميل الخدمات.</p>
  ),
  component: ServicesPage,
});

function ServicesPage() {
  const services = Route.useLoaderData();
  const { category } = Route.useSearch();
  return <ServicesExplorer key={category ?? "all"} services={services} {...(category ? { initialCategory: category } : {})} />;
}
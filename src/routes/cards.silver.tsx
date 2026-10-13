import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("silver")!;
const title = "بطاقة إسعاد لأصحاب الهمم - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد لأصحاب الهمم: خصومات شاملة على المتاجر والمراكز العلاجية والخدمات. الإصدار 29.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/silver")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CardInfoPage tier={tier} />,
});

import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("seniors")!;
const title = "بطاقة إسعاد لكبار المواطنين - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد لكبار المواطنين: خصومات واسعة على المتاجر والخدمات الصحية والسفر. الإصدار 29.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/seniors")({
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

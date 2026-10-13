import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("citizen-employees")!;
const title = "بطاقة إسعاد للمواطنين الموظفين - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد للمواطنين الموظفين: خصومات تصل إلى 70% على المتاجر والفنادق والخدمات. الإصدار 54.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/citizen-employees")({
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

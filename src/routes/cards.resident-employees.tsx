import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("resident-employees")!;
const title = "بطاقة إسعاد للمقيمين الموظفين - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد للمقيمين الموظفين: خصومات واسعة على المتاجر والمطاعم والخدمات. الإصدار 64.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/resident-employees")({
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

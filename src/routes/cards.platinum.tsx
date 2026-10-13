import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("platinum")!;
const title = "بطاقة إسعاد للمتقاعدين - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد للمتقاعدين: خصومات واسعة على المتاجر والفنادق والخدمات الصحية. الإصدار 39.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/platinum")({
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

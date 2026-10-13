import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("gold")!;
const title = "بطاقة إسعاد لموظفي حكومة دبي - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد لموظفي حكومة دبي: خصومات حتى 70% في آلاف المتاجر والمطاعم والفنادق. الإصدار 49.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/gold")({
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

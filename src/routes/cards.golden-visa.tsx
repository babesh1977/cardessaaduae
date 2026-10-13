import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("golden-visa")!;
const title = "بطاقة إسعاد لحاملي الإقامة الذهبية - إسعاد الإمارات";
const description = "تفاصيل بطاقة إسعاد لحاملي الإقامة الذهبية: خصومات حصرية على المتاجر والفنادق والخدمات. الإصدار 99.99 درهم والتجديد 4.99 درهم.";

export const Route = createFileRoute("/cards/golden-visa")({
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

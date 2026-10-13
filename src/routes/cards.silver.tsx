import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("silver")!;
const title = "العضوية الفضية - فزعة الإمارات";
const description = "تفاصيل العضوية الفضية: خصومات حتى 60% على التذاكر وخدمات أساسية للأسر الجديدة. البطاقة مجانية ورسوم التوصيل 5 درهم.";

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

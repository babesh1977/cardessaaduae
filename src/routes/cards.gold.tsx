import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("gold")!;
const title = "العضوية الذهبية - فزعة الإمارات";
const description = "تفاصيل العضوية الذهبية: خصومات حتى 70% على التذاكر ومزايا موسّعة للأسر من 1 إلى 3 أبناء. البطاقة مجانية ورسوم التوصيل 5 درهم.";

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

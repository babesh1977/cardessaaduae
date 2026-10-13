import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("family")!;
const title = "بطاقة الأسرة - فزعة الإمارات";
const description = "تفاصيل بطاقة الأسرة: مزايا شاملة لجميع أفراد الأسرة وخصومات عائلية في أكثر من 30,000 منفذ. البطاقة مجانية ورسوم التوصيل 5 درهم.";

export const Route = createFileRoute("/cards/family")({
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

import { createFileRoute } from "@tanstack/react-router";
import CardInfoPage from "@/pages/CardInfoPage";
import { getTierBySlug } from "@/data/membershipTiers";

const tier = getTierBySlug("platinum")!;
const title = "العضوية البلاتينية - فزعة الإمارات";
const description = "تفاصيل العضوية البلاتينية: أعلى الخصومات في أكثر من 30,000 منفذ، مزايا للأسر الكبيرة وأصحاب الهمم. البطاقة مجانية ورسوم التوصيل 5 درهم.";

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

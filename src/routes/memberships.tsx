import { createFileRoute } from "@tanstack/react-router";
import MembershipsPage from "@/pages/MembershipsPage";

export const Route = createFileRoute("/memberships")({
  head: () => ({
    meta: [
      { title: "أنواع العضويات | فزعة" },
      { name: "description", content: "اختر فئة بطاقة فزعة المناسبة لك واطلب بطاقة جديدة ابتداءً من 29.99 درهم حسب الفئة مع توصيل مجاني." },
      { property: "og:title", content: "أنواع العضويات | فزعة" },
      { property: "og:description", content: "اختر فئة بطاقة فزعة واطلب بطاقتك الجديدة مع خصومات تصل إلى 70%." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MembershipsPage,
});

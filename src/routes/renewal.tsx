import { createFileRoute } from "@tanstack/react-router";
import RenewalPage from "@/pages/RenewalPage";

export const Route = createFileRoute("/renewal")({
  head: () => ({ meta: [{ title: "تجديد البطاقة | فزعة" }, { name: "description", content: "جدّد بطاقة فزعة بـ 4.99 درهم فقط لأي فئة، وفعّل الخصومات الجديدة التي تصل إلى 70% مع توصيل مجاني." }, { property: "og:title", content: "تجديد البطاقة | فزعة" }, { property: "og:description", content: "تجديد واستبدال بطاقة فزعة برسوم موحدة 4.99 درهم وتوصيل مجاني." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: RenewalPage,
});

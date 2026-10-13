import { createFileRoute } from "@tanstack/react-router";
import RenewalPage from "@/pages/RenewalPage";

export const Route = createFileRoute("/renewal")({
  head: () => ({ meta: [{ title: "تجديد البطاقة | إسعاد" }, { name: "description", content: "جدّد بطاقة إسعاد بـ 4.99 درهم فقط لأي فئة، وفعّل الخصومات الجديدة التي تصل إلى 70% مع توصيل مجاني." }, { property: "og:title", content: "تجديد البطاقة | إسعاد" }, { property: "og:description", content: "تجديد واستبدال بطاقة إسعاد برسوم موحدة 4.99 درهم وتوصيل مجاني." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: RenewalPage,
});

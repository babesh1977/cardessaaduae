import { createFileRoute } from "@tanstack/react-router";
import OrderPage from "@/pages/OrderPage";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "طلب البطاقة | إسعاد" },
      { name: "description", content: "أكمل بيانات طلب بطاقة العضوية." },
      { property: "og:title", content: "طلب البطاقة | إسعاد" },
      { property: "og:description", content: "أكمل بيانات طلب بطاقة العضوية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OrderPage,
});

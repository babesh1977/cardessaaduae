import { createFileRoute } from "@tanstack/react-router";
import OrderPage from "@/pages/OrderPage";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "طلب البطاقة | فزعة" },
      { name: "description", content: "أكمل بيانات طلب بطاقة العضوية." },
      { property: "og:title", content: "طلب البطاقة | فزعة" },
      { property: "og:description", content: "أكمل بيانات طلب بطاقة العضوية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OrderPage,
});

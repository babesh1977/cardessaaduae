import { createFileRoute } from "@tanstack/react-router";
import OrderPage from "@/pages/OrderPage";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "طلب البطاقة - فزاع الإمارات" },
      { name: "description", content: "أكمل بيانات طلب بطاقة العضوية." },
      { property: "og:title", content: "طلب البطاقة - فزاع الإمارات" },
      { property: "og:description", content: "أكمل بيانات طلب بطاقة العضوية." },
    ],
  }),
  component: OrderPage,
});

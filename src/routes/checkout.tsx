import { createFileRoute } from "@tanstack/react-router";
import CheckoutPage from "@/pages/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "ملخص الطلب - فزاع الإمارات" },
      { name: "description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
      { property: "og:title", content: "ملخص الطلب - فزاع الإمارات" },
      { property: "og:description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
    ],
  }),
  component: CheckoutPage,
});

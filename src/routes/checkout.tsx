import { createFileRoute } from "@tanstack/react-router";
import CheckoutPage from "@/pages/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "ملخص الطلب | فزعة" },
      { name: "description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
      { property: "og:title", content: "ملخص الطلب | فزعة" },
      { property: "og:description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutPage,
});

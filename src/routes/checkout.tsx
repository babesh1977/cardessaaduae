import { createFileRoute } from "@tanstack/react-router";
import CheckoutPage from "@/pages/CheckoutPage";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "ملخص الطلب | إسعاد" },
      { name: "description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
      { property: "og:title", content: "ملخص الطلب | إسعاد" },
      { property: "og:description", content: "راجع ملخص طلب بطاقتك ورسوم التوصيل قبل إتمام الدفع." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckoutPage,
});

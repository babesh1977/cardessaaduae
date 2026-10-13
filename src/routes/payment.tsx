import { createFileRoute } from "@tanstack/react-router";
import PaymentPage from "@/pages/PaymentPage";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "الدفع - فزاع الإمارات" },
      { name: "description", content: "إتمام عملية الدفع بأمان." },
      { property: "og:title", content: "الدفع - فزاع الإمارات" },
      { property: "og:description", content: "إتمام عملية الدفع بأمان." },
    ],
  }),
  component: PaymentPage,
});

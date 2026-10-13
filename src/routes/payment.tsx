import { createFileRoute } from "@tanstack/react-router";
import PaymentPage from "@/pages/PaymentPage";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "الدفع | إسعاد" },
      { name: "description", content: "إتمام عملية الدفع بأمان." },
      { property: "og:title", content: "الدفع | إسعاد" },
      { property: "og:description", content: "إتمام عملية الدفع بأمان." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PaymentPage,
});

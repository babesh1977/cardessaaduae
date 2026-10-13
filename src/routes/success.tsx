import { createFileRoute } from "@tanstack/react-router";
import SuccessPage from "@/pages/SuccessPage";

export const Route = createFileRoute("/success")({
  head: () => ({ meta: [{ title: "تم بنجاح | إسعاد" }, { name: "description", content: "تم استلام طلبك بنجاح." }, { property: "og:title", content: "تم بنجاح | إسعاد" }, { property: "og:description", content: "تم استلام طلبك بنجاح." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: SuccessPage,
});

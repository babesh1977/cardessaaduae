import { createFileRoute } from "@tanstack/react-router";
import SuccessPage from "@/pages/SuccessPage";

export const Route = createFileRoute("/success")({
  head: () => ({ meta: [{ title: "تم بنجاح - فزاع الإمارات" }, { name: "description", content: "تم استلام طلبك بنجاح." }] }),
  component: SuccessPage,
});

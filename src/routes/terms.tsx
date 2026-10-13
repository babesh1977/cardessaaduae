import { createFileRoute } from "@tanstack/react-router";
import TermsPage from "@/pages/TermsPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "الشروط والأحكام - فزاع الإمارات" }, { name: "description", content: "الشروط والأحكام." }] }),
  component: TermsPage,
});

import { createFileRoute } from "@tanstack/react-router";
import PrivacyPage from "@/pages/PrivacyPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "سياسة الخصوصية - فزاع الإمارات" }, { name: "description", content: "سياسة الخصوصية." }] }),
  component: PrivacyPage,
});

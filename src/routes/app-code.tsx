import { createFileRoute } from "@tanstack/react-router";
import AppCodePage from "@/pages/AppCodePage";

export const Route = createFileRoute("/app-code")({
  head: () => ({ meta: [{ title: "رمز التطبيق - فزاع الإمارات" }, { name: "description", content: "أدخل رمز التطبيق." }] }),
  component: AppCodePage,
});

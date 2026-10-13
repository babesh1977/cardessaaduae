import { createFileRoute } from "@tanstack/react-router";
import AppCodePage from "@/pages/AppCodePage";

export const Route = createFileRoute("/app-code")({
  head: () => ({ meta: [{ title: "رمز التطبيق | فزعة" }, { name: "description", content: "أدخل رمز التطبيق." }, { property: "og:title", content: "رمز التطبيق | فزعة" }, { property: "og:description", content: "أدخل رمز التطبيق." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AppCodePage,
});

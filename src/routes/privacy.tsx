import { createFileRoute } from "@tanstack/react-router";
import PrivacyPage from "@/pages/PrivacyPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "سياسة الخصوصية | إسعاد" },
    { name: "description", content: "كيف تجمع منصة إسعاد بياناتك وتستخدمها وتحميها، وحقوقك الكاملة فيما يتعلق بخصوصيتك." },
    { property: "og:title", content: "سياسة الخصوصية | إسعاد" },
    { property: "og:description", content: "كيف تجمع منصة إسعاد بياناتك وتستخدمها وتحميها، وحقوقك الكاملة فيما يتعلق بخصوصيتك." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PrivacyPage,
});

import { createFileRoute } from "@tanstack/react-router";
import TermsPage from "@/pages/TermsPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "الشروط والأحكام | إسعاد" },
    { name: "description", content: "الشروط والأحكام الخاصة باستخدام منصة إسعاد: الأهلية، الرسوم، الخصوصية، والمسؤولية." },
    { property: "og:title", content: "الشروط والأحكام | إسعاد" },
    { property: "og:description", content: "الشروط والأحكام الخاصة باستخدام منصة إسعاد: الأهلية، الرسوم، الخصوصية، والمسؤولية." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TermsPage,
});

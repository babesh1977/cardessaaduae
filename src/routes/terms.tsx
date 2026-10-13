import { createFileRoute } from "@tanstack/react-router";
import TermsPage from "@/pages/TermsPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "الشروط والأحكام | فزعة" },
    { name: "description", content: "الشروط والأحكام الخاصة باستخدام منصة فزعة: الأهلية، الرسوم، الخصوصية، والمسؤولية." },
    { property: "og:title", content: "الشروط والأحكام | فزعة" },
    { property: "og:description", content: "الشروط والأحكام الخاصة باستخدام منصة فزعة: الأهلية، الرسوم، الخصوصية، والمسؤولية." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: TermsPage,
});

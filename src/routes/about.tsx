import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "من نحن | فزعة" }, { name: "description", content: "تعرّف على برنامج فزعة للخصومات والامتيازات في الإمارات، رؤيتنا ورسالتنا وقيمنا." }, { property: "og:title", content: "من نحن | فزعة" }, { property: "og:description", content: "برنامج فزعة للخصومات والامتيازات الإماراتي." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AboutPage,
});

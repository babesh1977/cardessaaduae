import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "من نحن | إسعاد" }, { name: "description", content: "تعرّف على برنامج إسعاد للخصومات والامتيازات في الإمارات، رؤيتنا ورسالتنا وقيمنا." }, { property: "og:title", content: "من نحن | إسعاد" }, { property: "og:description", content: "برنامج إسعاد للخصومات والامتيازات الإماراتي." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: AboutPage,
});

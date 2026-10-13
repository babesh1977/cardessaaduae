import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

const TITLE = "إسعاد - بطاقة الخصومات والامتيازات | ESAAD Card UAE";
const DESC =
  "بطاقة إسعاد الإمارات - بطاقة الخصومات والامتيازات الأولى في الدولة. وفّر أكثر مع مئات الشركاء المعتمدين.";
const OG_IMAGE =
  "https://cardessaaduae.lovable.app/__l5e/assets-v1/4cce594b-c37d-4c04-b844-81904d12073e/og-esaad.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "author", content: "ESAAD Card UAE" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

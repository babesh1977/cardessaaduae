import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

const TITLE = "فزعة - بطاقة الخصومات والامتيازات | FAZAA Card UAE";
const DESC =
  "بطاقة فزعة الإمارات - بطاقة الخصومات والامتيازات الأولى في الدولة. وفّر أكثر مع مئات الشركاء المعتمدين.";
const OG_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/HaiairpyKfQOCEy1eJzQI44XYEr1/social-images/social-1775936050787-%D9%81%D8%B2%D8%B9%D8%A9.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "author", content: "FAZAA Card UAE" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }),
  component: Index,
});

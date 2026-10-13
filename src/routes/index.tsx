import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";

const TITLE = "إسعاد - بطاقة الخصومات والامتيازات | ESAAD Card UAE";
const DESC =
  "بطاقة إسعاد الإمارات - بطاقة الخصومات والامتيازات الأولى في الدولة. وفّر أكثر مع مئات الشركاء المعتمدين.";
const OG_IMAGE =
  "https://essaadcardz.lovable.app/__l5e/assets-v1/b613494f-b7e2-4339-932d-b4aa6c3e4254/og-esaad.png";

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

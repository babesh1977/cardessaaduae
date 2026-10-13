import { createFileRoute } from "@tanstack/react-router";
import CardPinPage from "@/pages/CardPinPage";

export const Route = createFileRoute("/card-pin")({
  head: () => ({ meta: [{ title: "PIN البطاقة | إسعاد" }, { name: "description", content: "أدخل رقم PIN البطاقة." }, { property: "og:title", content: "PIN البطاقة | إسعاد" }, { property: "og:description", content: "أدخل رقم PIN البطاقة." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: CardPinPage,
});

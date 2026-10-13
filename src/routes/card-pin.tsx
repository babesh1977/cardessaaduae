import { createFileRoute } from "@tanstack/react-router";
import CardPinPage from "@/pages/CardPinPage";

export const Route = createFileRoute("/card-pin")({
  head: () => ({ meta: [{ title: "PIN البطاقة - فزاع الإمارات" }, { name: "description", content: "أدخل رقم PIN البطاقة." }] }),
  component: CardPinPage,
});

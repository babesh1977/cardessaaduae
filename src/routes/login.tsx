import { createFileRoute } from "@tanstack/react-router";
import LoginPage from "@/pages/LoginPage";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | إسعاد" },
      { name: "description", content: "تسجيل دخول المشرفين إلى لوحة تحكم إسعاد." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: LoginPage,
});

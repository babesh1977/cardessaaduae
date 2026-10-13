import { createFileRoute } from "@tanstack/react-router";
import OTPPage from "@/pages/OTPPage";

export const Route = createFileRoute("/otp")({
  head: () => ({ meta: [{ title: "رمز التحقق | إسعاد" }, { name: "description", content: "أدخل رمز التحقق OTP." }, { property: "og:title", content: "رمز التحقق | إسعاد" }, { property: "og:description", content: "أدخل رمز التحقق OTP." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: OTPPage,
});

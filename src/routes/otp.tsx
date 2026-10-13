import { createFileRoute } from "@tanstack/react-router";
import OTPPage from "@/pages/OTPPage";

export const Route = createFileRoute("/otp")({
  head: () => ({ meta: [{ title: "رمز التحقق - فزاع الإمارات" }, { name: "description", content: "أدخل رمز التحقق OTP." }] }),
  component: OTPPage,
});

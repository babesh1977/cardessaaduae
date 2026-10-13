import { useVisitorId } from "@/lib/visitor";
import { CheckCircle2, CreditCard, Clock, Hash, MapPin, Phone, Home } from "lucide-react";
import { useMemo } from "react";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { usePageTransition } from "@/components/PageTransition";
import logo from "@/assets/esaad-logo-v4.png";
import { useLanguage } from "@/i18n/LanguageProvider";

const SuccessPage = () => {
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t } = useLanguage();

  const orderNumber = useMemo(() => {
    // Deterministic per visitor so server and browser render the same number.
    const src = visitorId || "fazaa";
    let h = 0;
    for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) >>> 0;
    return "ORD-" + h.toString(36).toUpperCase().padStart(6, "0").slice(-6);
  }, [visitorId]);

  return (
    <div className="min-h-screen bg-muted flex flex-col items-center justify-center px-4">
      {transitionOverlay}
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-4">
          <img src={logo} alt={t("إسعاد", "ESAAD")} className="h-14 w-auto" />
        </div>
        <div className="bg-card rounded-2xl border border-border shadow-card p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 animate-[scale-in_0.3s_ease-out]">
            <CheckCircle2 className="text-green-600" size={40} />
          </div>

          <h1 className="text-2xl font-black text-foreground mb-2">
            {t("تم طلب بطاقتك بنجاح! 🎉", "Your card request was successful! 🎉")}
          </h1>

          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 mb-4">
            <Hash size={14} />
            <span className="text-sm font-bold tracking-wide">{orderNumber}</span>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed text-sm">
            {t(
              "تمت معالجة طلبك بنجاح. سيتم توصيل بطاقتك إلى عنوانك المسجل وسيتواصل معك فريقنا لتأكيد موعد التوصيل.",
              "Your request has been processed successfully. Your card will be delivered to your registered address, and our team will contact you to confirm the delivery time."
            )}
          </p>

          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <CreditCard className="text-green-600" size={16} />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-muted-foreground">{t("حالة الطلب", "Order status")}</p>
                <p className="text-sm font-bold text-green-600">{t("مؤكد ✓", "Confirmed ✓")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="text-primary" size={16} />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-muted-foreground">{t("وقت التوصيل المتوقع", "Estimated delivery time")}</p>
                <p className="text-sm font-bold text-foreground">{t("٣ - ٥ أيام عمل", "3 - 5 business days")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="text-primary" size={16} />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-muted-foreground">{t("التوصيل", "Delivery")}</p>
                <p className="text-sm font-bold text-foreground">{t("سيتم التوصيل إلى عنوانك المسجل", "Delivery will be made to your registered address")}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="text-primary" size={16} />
              </div>
              <div className="text-right flex-1">
                <p className="text-xs text-muted-foreground">{t("التواصل", "Contact")}</p>
                <p className="text-sm font-bold text-foreground">{t("سنتواصل معك لتأكيد الموعد", "We will contact you to confirm the appointment")}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => startTransition("/", {
              title: t("جاري العودة إلى الصفحة الرئيسية", "Returning to the home page"),
              subtitle: t("شكراً لثقتك بإسعاد", "Thank you for trusting ESAAD"),
              icon: Home,
            })}
            className="w-full py-4 rounded-xl bg-gradient-gold text-accent-foreground font-bold text-lg hover:opacity-90 transition-opacity"
          >
            {t("العودة للرئيسية", "Back to Home")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;

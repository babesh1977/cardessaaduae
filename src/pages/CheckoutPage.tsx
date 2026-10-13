import { useVisitorId } from "@/lib/visitor";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import logo from "@/assets/esaad-logo-v4.png";
import {
  CreditCard,
  MapPin,
  User,
  Truck,
  Receipt,
  ChevronLeft,
  ShieldCheck,
  BadgeCheck,
  Loader2,
} from "lucide-react";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";

import { getCardFee, formatFee, MAX_DISCOUNT } from "@/lib/pricing";

interface VisitorSummary {
  name: string | null;
  mobile: string | null;
  id_number: string | null;
  id_front_path: string | null;
  id_back_path: string | null;
  card_type: string | null;
  emirate: string | null;
  city: string | null;
  area: string | null;
  street: string | null;
  building: string | null;
  address_notes: string | null;
  request_type: string | null;
  previous_card_number: string | null;
}

const CheckoutPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();

  const cardTypeLabels: Record<string, string> = {
    "gov-employees": t("لموظفي حكومة دبي", "for Dubai Government Employees"),
    retirees: t("للمتقاعدين", "for Retirees"),
    "people-of-determination": t("لأصحاب الهمم", "for People of Determination"),
    seniors: t("لكبار المواطنين", "for Senior Citizens"),
    "golden-visa": t("لحاملي الإقامة الذهبية", "for Golden Visa Holders"),
    "citizen-employees": t("للمواطنين الموظفين", "for Citizen Employees"),
    "resident-employees": t("للمقيمين الموظفين", "for Resident Employees"),
  };

  const [visitor, setVisitor] = useState<VisitorSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const redirectedRef = useRef(false);
  useEffect(() => {
    if (!mounted || redirectedRef.current) return;
    let cancelled = false;
    const goOrder = () => {
      if (redirectedRef.current) return;
      redirectedRef.current = true;
      navigate("/order");
    };
    const fetchVisitor = async () => {
      if (!visitorId) {
        goOrder();
        return;
      }
      const { data, error } = await supabase
        .from("visitors")
        .select("name, mobile, id_number, id_front_path, id_back_path, card_type, emirate, city, area, street, building, address_notes, request_type, previous_card_number")
        .eq("id", visitorId)
        .maybeSingle();
      if (cancelled) return;
      if (error || !data) {
        toast.error(t("تعذر تحميل ملخص الطلب، يرجى إعادة تعبئة الطلب", "Failed to load the order summary, please fill out the order again"));
        goOrder();
        return;
      }
      setVisitor(data);
      setLoading(false);
    };
    fetchVisitor();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitorId, mounted]);

  const isRenewal = visitor?.request_type === "renewal";
  const fee = getCardFee(visitor?.request_type, visitor?.card_type);

  const handleConfirm = () => {
    startTransition("/payment", {
      title: t("تم تأكيد طلبك", "Your order has been confirmed"),
      subtitle: t("جاري تحويلك إلى صفحة الدفع الآمنة", "Redirecting you to the secure payment page"),
      icon: ShieldCheck,
    });
  };

  const rowClass = "flex items-center justify-between gap-3 py-2 border-b border-border/30 last:border-0";
  const labelClass = "text-xs text-muted-foreground";
  const valueClass = "text-sm font-bold text-foreground text-left";

  return (
    <div className="min-h-screen bg-background">
      {transitionOverlay}
      <Navbar />
      <div className="pt-20 pb-10">
        {/* Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[hsl(var(--navy))] via-[hsl(var(--primary))] to-background">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-32 h-32 rounded-full bg-[hsl(var(--gold))] blur-3xl" />
            <div className="absolute bottom-8 left-4 w-24 h-24 rounded-full bg-[hsl(var(--gold-light))] blur-2xl" />
          </div>

          <div className="container mx-auto px-4 pt-8 pb-10 relative z-10">
            <div className="text-center">
              <img src={logo} alt={t("إسعاد", "Esaad")} className="h-14 w-auto mx-auto mb-4 drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" />
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <Receipt className="w-5 h-5 text-[hsl(var(--gold))]" />
                <h1 className="text-xl md:text-2xl font-black text-primary-foreground drop-shadow-sm">
                  {t("ملخص الطلب", "Order Summary")}
                </h1>
              </div>
              <p className="text-xs text-primary-foreground/70">
                {t("راجع بيانات طلبك قبل المتابعة إلى الدفع", "Review your order details before proceeding to payment")}
              </p>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 40" fill="none" className="w-full h-6">
              <path d="M0 40V20C240 0 480 0 720 20C960 40 1200 40 1440 20V40H0Z" fill="hsl(var(--background))" />
            </svg>
          </div>
        </div>

        <div className="container mx-auto px-4 -mt-4">
          {loading ? (
            <div className="max-w-md mx-auto flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">{t("جاري تحميل ملخص الطلب...", "Loading order summary...")}</p>
            </div>
          ) : visitor ? (
            <div className="max-w-md mx-auto space-y-4">
              {/* Order Summary */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-5 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-foreground">{t("بيانات الطلب", "Order Details")}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("الاسم الكامل", "Full Name")}</span>
                  <span className={valueClass}>{visitor.name}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("رقم الهاتف", "Phone Number")}</span>
                  <span className={valueClass} dir="ltr">{visitor.mobile}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("صور الهوية", "ID Photos")}</span>
                  <span className={valueClass}>{visitor.id_front_path && visitor.id_back_path ? t("مرفقة (أمام وخلف)", "Attached (front & back)") : "—"}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("نوع البطاقة", "Card Type")}</span>
                  <span className={valueClass}>
                    {t("بطاقة إسعاد", "Esaad Card")} {visitor.card_type ? (cardTypeLabels[visitor.card_type] || visitor.card_type) : ""}
                  </span>
                </div>
              </div>

              {/* Address */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-5 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold text-foreground">{t("عنوان التوصيل", "Delivery Address")}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("الإمارة", "Emirate")}</span>
                  <span className={valueClass}>{visitor.emirate}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("المدينة", "City")}</span>
                  <span className={valueClass}>{visitor.city}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("المنطقة", "Area")}</span>
                  <span className={valueClass}>{visitor.area}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("الشارع", "Street")}</span>
                  <span className={valueClass}>{visitor.street}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("رقم المبنى", "Building Number")}</span>
                  <span className={valueClass}>{visitor.building}</span>
                </div>
                {visitor.address_notes && (
                  <div className={rowClass}>
                    <span className={labelClass}>{t("ملاحظات", "Notes")}</span>
                    <span className={valueClass}>{visitor.address_notes}</span>
                  </div>
                )}
              </div>

              {/* Cost Breakdown */}
              <div className="bg-card rounded-2xl border border-[hsl(var(--gold))]/30 shadow-sm p-5 space-y-2">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-4 h-4 text-[hsl(var(--gold))]" />
                  <span className="text-sm font-bold text-foreground">{t("تفاصيل التكلفة", "Cost Details")}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("نوع الطلب", "Request Type")}</span>
                  <span className={valueClass}>
                    {isRenewal ? t("تجديد واستبدال بطاقة", "Card renewal & replacement") : t("إصدار بطاقة جديدة", "New card issuance")}
                  </span>
                </div>
                {isRenewal && visitor.previous_card_number && (
                  <div className={rowClass}>
                    <span className={labelClass}>{t("رقم البطاقة الحالية", "Current Card Number")}</span>
                    <span className={valueClass} dir="ltr">{visitor.previous_card_number}</span>
                  </div>
                )}
                <div className={rowClass}>
                  <span className={labelClass}>{isRenewal ? t("رسوم التجديد", "Renewal Fee") : t("رسوم الإصدار", "Issuance Fee")}</span>
                  <span className={valueClass}>{formatFee(fee)} {t("درهم", "AED")}</span>
                </div>
                <div className={rowClass}>
                  <span className={labelClass}>{t("التوصيل (أرامكس)", "Delivery (Aramex)")}</span>
                  <span className="text-sm font-bold text-green-600 flex items-center gap-1">
                    <BadgeCheck className="w-4 h-4" />
                    {t("مجاني", "Free")}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-3 mt-1 border-t-2 border-dashed border-border/50">
                  <span className="text-sm font-black text-foreground">{t("الإجمالي المطلوب دفعه", "Total Amount Due")}</span>
                  <span className="text-lg font-black text-[hsl(var(--gold))]">{formatFee(fee)} {t("درهم", "AED")}</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
                  {isRenewal
                    ? t(`رسوم ثابتة لتجديد أي فئة، وتمنحك الخصومات الجديدة التي تصل إلى ${MAX_DISCOUNT}%. يتم إلغاء بطاقتك القديمة تلقائياً عند إصدار الجديدة.`, `A flat fee to renew any category, unlocking the new discounts of up to ${MAX_DISCOUNT}%. Your old card is cancelled automatically once the new one is issued.`)
                    : t("رسوم ثابتة لإصدار البطاقة بغض النظر عن فئتها، والتوصيل مجاني إلى عنوانك.", "A flat issuance fee regardless of category, with free delivery to your address.")}
                </p>
              </div>

              {/* Confirm Button */}
              <button
                onClick={handleConfirm}
                className="w-full py-3.5 rounded-xl bg-gradient-gold text-accent-foreground font-bold text-base hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <CreditCard className="w-5 h-5" />
                {t("تأكيد الطلب والمتابعة للدفع", "Confirm Order and Proceed to Payment")}
                <ChevronLeft className="w-5 h-5" />
              </button>

              <p className="text-[11px] text-center text-muted-foreground flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t("دفع آمن ومشفر 100%", "100% secure and encrypted payment")}
              </p>
            </div>
          ) : null}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CheckoutPage;

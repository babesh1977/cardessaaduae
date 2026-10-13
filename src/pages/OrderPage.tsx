import { useVisitorId } from "@/lib/visitor";
import { useState } from "react";
import { useNavigate, useSearchParams } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import cardsAll from "@/assets/fazaa-cards-hero.jpg";
import logo from "@/assets/fazaa-logo.png";
import { CreditCard, MapPin, User, Phone, IdCard, ChevronLeft, ShieldCheck } from "lucide-react";
import { useRedirectListener } from "@/hooks/useRedirectListener";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";

const OrderPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const visitorId = useVisitorId();
  useRedirectListener(visitorId);
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const [searchParams] = useSearchParams();
  const orderType = searchParams.get("type");

  const cardTypes = [
    { value: "platinum", label: t("بلاتينية", "Platinum") },
    { value: "gold", label: t("ذهبية", "Gold") },
    { value: "silver", label: t("فضية", "Silver") },
    { value: "shopping", label: t("تسوق", "Shopping") },
  ];

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    idNumber: "",
    cardType: "",
    emirate: "",
    city: "",
    area: "",
    street: "",
    building: "",
    addressNotes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data, error } = await supabase.from("visitors").insert({
        name: form.name,
        mobile: form.mobile,
        id_number: form.idNumber,
        card_type: form.cardType,
        address: `${form.emirate} - ${form.city} - ${form.area} - ${form.street} - ${form.building}`,
        emirate: form.emirate,
        city: form.city,
        area: form.area,
        street: form.street,
        building: form.building,
        address_notes: form.addressNotes,
        order_type: orderType,
      }).select("id").single();
      if (error) throw error;
      toast.success(t("تم إرسال الطلب بنجاح!", "Order submitted successfully!"));
      localStorage.setItem("visitor_id", data.id);
      startTransition("/checkout", {
        title: t("تم استلام طلبك بنجاح", "Your order has been received"),
        subtitle: t("جاري تحويلك إلى ملخص الطلب لمراجعة بياناتك قبل الدفع", "Redirecting you to the order summary to review your details before payment"),
        icon: ShieldCheck,
      });
    } catch (err) {
      console.error(err);
      toast.error(t("حدث خطأ أثناء إرسال الطلب", "An error occurred while submitting the order"));
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    switch (orderType) {
      case "family": return t("طلب بطاقة الأسرة", "Family Card Order");
      case "resident": return t("طلب بطاقة للمقيمين", "Resident Card Order");
      case "delivery": return t("طلب توصيل بطاقة", "Card Delivery Order");
      default: return t("التسجيل في فزعة", "Register with Fazzaa");
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border/60 bg-background/80 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all text-sm";
  const selectClass = "w-full px-4 py-3 rounded-xl border border-border/60 bg-background/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 appearance-none transition-all text-sm";

  return (
    <div className="min-h-screen bg-background">
      {transitionOverlay}
      <Navbar />
      <div className="pt-20 pb-10">
        {/* Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[hsl(var(--navy))] via-[hsl(var(--primary))] to-background">
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-32 h-32 rounded-full bg-[hsl(var(--gold))] blur-3xl" />
            <div className="absolute bottom-8 left-4 w-24 h-24 rounded-full bg-[hsl(var(--gold-light))] blur-2xl" />
          </div>
          
          <div className="container mx-auto px-4 pt-8 pb-6 relative z-10">
            <div className="text-center">
              <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-14 w-auto mx-auto mb-4 drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" />
              
              <div className="flex items-center justify-center mb-5">
                <img
                  src={cardsAll}
                  alt={t("بطاقات العضوية", "Membership cards")}
                  className="w-[85%] max-w-sm object-contain rounded-xl shadow-2xl shadow-black/30"
                />
              </div>
              
              <h1 className="text-xl md:text-2xl font-black text-primary-foreground mb-1.5 drop-shadow-sm">
                {getTitle()}
              </h1>
              <p className="text-xs text-primary-foreground/70">
                {t("أدخل البيانات المطلوبة لإكمال طلب البطاقة", "Enter the required details to complete your card order")}
              </p>
            </div>
          </div>
          
          {/* Wave separator */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 40" fill="none" className="w-full h-6">
              <path d="M0 40V20C240 0 480 0 720 20C960 40 1200 40 1440 20V40H0Z" fill="hsl(var(--background))" />
            </svg>
          </div>
        </div>

        {/* Form */}
        <div className="container mx-auto px-4 -mt-1">
          <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto space-y-4"
          >
            {/* Personal Info Section */}
            <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-5 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-foreground">{t("البيانات الشخصية", "Personal Information")}</span>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("الاسم الكامل", "Full Name")}</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t("أدخل اسمك الكامل", "Enter your full name")}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("رقم الهاتف", "Phone Number")}</label>
                <input
                  type="tel"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="05XXXXXXXX"
                  dir="ltr"
                  required
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("رقم الهوية", "ID Number")}</label>
                <input
                  type="text"
                  name="idNumber"
                  value={form.idNumber}
                  onChange={handleChange}
                  placeholder={t("أدخل رقم الهوية", "Enter your ID number")}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("نوع البطاقة", "Card Type")}</label>
                <select
                  name="cardType"
                  value={form.cardType}
                  onChange={handleChange}
                  required
                  className={selectClass}
                >
                  <option value="" disabled>{t("اختر نوع البطاقة", "Select card type")}</option>
                  {cardTypes.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Address Section */}
            <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-5 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-foreground">{t("عنوان التوصيل", "Delivery Address")}</span>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("الإمارة", "Emirate")}</label>
                <select
                  name="emirate"
                  value={form.emirate}
                  onChange={handleChange}
                  required
                  className={selectClass}
                >
                  <option value="" disabled>{t("اختر الإمارة", "Select emirate")}</option>
                  <option value="أبوظبي">{t("أبوظبي", "Abu Dhabi")}</option>
                  <option value="دبي">{t("دبي", "Dubai")}</option>
                  <option value="الشارقة">{t("الشارقة", "Sharjah")}</option>
                  <option value="عجمان">{t("عجمان", "Ajman")}</option>
                  <option value="أم القيوين">{t("أم القيوين", "Umm Al Quwain")}</option>
                  <option value="رأس الخيمة">{t("رأس الخيمة", "Ras Al Khaimah")}</option>
                  <option value="الفجيرة">{t("الفجيرة", "Fujairah")}</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{t("المدينة", "City")}</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder={t("المدينة", "City")}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{t("المنطقة", "Area")}</label>
                  <input
                    type="text"
                    name="area"
                    value={form.area}
                    onChange={handleChange}
                    placeholder={t("المنطقة", "Area")}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{t("الشارع", "Street")}</label>
                  <input
                    type="text"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    placeholder={t("اسم الشارع", "Street name")}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1">{t("رقم المبنى", "Building Number")}</label>
                  <input
                    type="text"
                    name="building"
                    value={form.building}
                    onChange={handleChange}
                    placeholder={t("رقم المبنى", "Building number")}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1">{t("ملاحظات إضافية (اختياري)", "Additional Notes (optional)")}</label>
                <textarea
                  name="addressNotes"
                  value={form.addressNotes}
                  onChange={(e) => setForm({ ...form, addressNotes: e.target.value })}
                  placeholder={t("رقم الشقة، الطابق...", "Apartment number, floor...")}
                  rows={2}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-gold text-accent-foreground font-bold text-base hover:opacity-90 transition-all shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                t("جاري الإرسال...", "Submitting...")
              ) : (
                <>
                  {t("المتابعة", "Continue")}
                  <ChevronLeft className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderPage;

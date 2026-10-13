import { useVisitorId } from "@/lib/visitor";
import { useState } from "react";
import { useNavigate, useSearchParams } from "@/lib/router";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import cardsAll from "@/assets/card-esaad-green.png";
import logo from "@/assets/esaad-logo-v4.png";
import {
  MapPin, User, ChevronLeft, ShieldCheck, RefreshCw, BadgePercent,
  Truck, Lock, Sparkles, CheckCircle2, CreditCard, FileText, Upload,
} from "lucide-react";
import { CATEGORY_CARD_FEES, NEW_CARD_FEE, RENEWAL_FEE, MAX_DISCOUNT, formatFee, normalizeRequestType, type RequestType } from "@/lib/pricing";
import { getEmirates, getCities, getAreas } from "@/lib/uae-locations";
import { getCategoryRequirement, formatEligibility } from "@/lib/category-requirements";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";

const OrderPage = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const [searchParams] = useSearchParams();
  const orderType = searchParams.get("type");
  const [requestType, setRequestType] = useState<RequestType>(normalizeRequestType(searchParams.get("request")));
  const [renewal, setRenewal] = useState({ previousCardNumber: "", previousCardExpiry: "", reason: "" });
  const [eligibility, setEligibility] = useState<Record<string, string>>({});

  const cardTypes = [
    { value: "gov-employees", label: t("بطاقة إسعاد لموظفي حكومة دبي", "Esaad Card for Dubai Government Employees") },
    { value: "retirees", label: t("بطاقة إسعاد للمتقاعدين", "Esaad Card for Retirees") },
    { value: "people-of-determination", label: t("بطاقة إسعاد لأصحاب الهمم", "Esaad Card for People of Determination") },
    { value: "seniors", label: t("بطاقة إسعاد لكبار المواطنين", "Esaad Card for Senior Citizens") },
    { value: "golden-visa", label: t("بطاقة إسعاد لحاملي الإقامة الذهبية", "Esaad Card for Golden Visa Holders") },
    { value: "citizen-employees", label: t("بطاقة إسعاد للمواطنين الموظفين", "Esaad Card for Citizen Employees") },
    { value: "resident-employees", label: t("بطاقة إسعاد للمقيمين الموظفين", "Esaad Card for Resident Employees") },
  ];

  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);

  const handleIdFile = (side: "front" | "back") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error(t("يرجى اختيار ملف صورة فقط", "Please select an image file only"));
        e.target.value = "";
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error(t("حجم الصورة يجب ألا يتجاوز 10 ميجابايت", "Image size must not exceed 10MB"));
        e.target.value = "";
        return;
      }
    }
    if (side === "front") setIdFront(file); else setIdBack(file);
  };

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    cardType: orderType && ["gov-employees","retirees","people-of-determination","seniors","golden-visa","citizen-employees","resident-employees"].includes(orderType) ? orderType : "",
    emirate: "",
    city: "",
    area: "",
    street: "",
    building: "",
    addressNotes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Reset dependent fields: emirate → city → area
    if (name === "emirate") {
      setForm({ ...form, emirate: value, city: "", area: "" });
    } else if (name === "city") {
      setForm({ ...form, city: value, area: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (!idFront || !idBack) {
        toast.error(t("يرجى إرفاق صورة الهوية من الأمام والخلف", "Please attach front and back ID photos"));
        setLoading(false);
        return;
      }
      const uploadIdImage = async (file: File, side: "front" | "back") => {
        const ext = file.name.split(".").pop() || "jpg";
        const path = `${crypto.randomUUID()}-${side}.${ext}`;
        const { error: upErr } = await supabase.storage.from("id-documents").upload(path, file, { contentType: file.type });
        if (upErr) throw upErr;
        return path;
      };
      const [frontPath, backPath] = await Promise.all([uploadIdImage(idFront, "front"), uploadIdImage(idBack, "back")]);
      const { data, error } = await supabase.from("visitors").insert({
        name: form.name,
        mobile: form.mobile,
        id_number: "مرفقة كصورة",
        id_front_path: frontPath,
        id_back_path: backPath,
        card_type: form.cardType,
        address: `${form.emirate} - ${form.city} - ${form.area} - ${form.street} - ${form.building}`,
        emirate: form.emirate,
        city: form.city,
        area: form.area,
        street: form.street,
        building: form.building,
        address_notes: form.addressNotes,
        order_type: orderType,
        request_type: requestType,
        previous_card_number: requestType === "renewal" ? renewal.previousCardNumber : null,
        previous_card_expiry: requestType === "renewal" ? renewal.previousCardExpiry : null,
        renewal_reason: requestType === "renewal" ? renewal.reason : null,
        eligibility_details: formatEligibility(form.cardType, eligibility),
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
      case "gov-employees": return t("طلب بطاقة إسعاد لموظفي حكومة دبي", "Esaad Card Order for Dubai Government Employees");
      case "retirees": return t("طلب بطاقة إسعاد للمتقاعدين", "Esaad Card Order for Retirees");
      case "people-of-determination": return t("طلب بطاقة إسعاد لأصحاب الهمم", "Esaad Card Order for People of Determination");
      case "seniors": return t("طلب بطاقة إسعاد لكبار المواطنين", "Esaad Card Order for Senior Citizens");
      case "golden-visa": return t("طلب بطاقة إسعاد لحاملي الإقامة الذهبية", "Esaad Card Order for Golden Visa Holders");
      case "citizen-employees": return t("طلب بطاقة إسعاد للمواطنين الموظفين", "Esaad Card Order for Citizen Employees");
      case "resident-employees": return t("طلب بطاقة إسعاد للمقيمين الموظفين", "Esaad Card Order for Resident Employees");
      default: return t("التسجيل في إسعاد", "Register with Esaad");
    }
  };

  const currentFee = requestType === "renewal" ? RENEWAL_FEE : (CATEGORY_CARD_FEES[form.cardType] ?? NEW_CARD_FEE);
  const selectedCardLabel = cardTypes.find((c) => c.value === form.cardType)?.label;
  const categoryReq = getCategoryRequirement(form.cardType);

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border/60 bg-background/80 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all text-sm";
  const selectClass = "w-full px-4 py-3 rounded-xl border border-border/60 bg-background/80 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 appearance-none transition-all text-sm";
  const labelClass = "block text-xs font-medium text-muted-foreground mb-1";

  const steps = [
    { icon: FileText, label: t("بيانات الطلب", "Order details"), active: true },
    { icon: CreditCard, label: t("الدفع", "Payment"), active: false },
    { icon: Truck, label: t("التوصيل", "Delivery"), active: false },
  ];

  const trustItems = [
    { icon: Lock, text: t("بياناتك مشفّرة ومحمية", "Your data is encrypted and protected") },
    { icon: Truck, text: t("توصيل مجاني لجميع الإمارات", "Free delivery across the UAE") },
    { icon: BadgePercent, text: t(`خصومات تصل إلى ${MAX_DISCOUNT}%`, `Discounts up to ${MAX_DISCOUNT}%`) },
  ];

  return (
    <div className="min-h-screen bg-background">
      {transitionOverlay}
      <Navbar />
      <div className="pt-20 pb-10">
        {/* Hero Banner */}
        <div className="relative overflow-hidden bg-gradient-hero">
          <div className="absolute inset-0 hero-grid" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 w-32 h-32 rounded-full bg-gold blur-3xl" />
            <div className="absolute bottom-8 left-4 w-24 h-24 rounded-full bg-gold-light blur-2xl" />
          </div>

          <div className="container mx-auto px-4 pt-10 pb-14 relative z-10">
            <div className="text-center">
              <img src={logo} alt={t("إسعاد", "Esaad")} className="h-14 w-auto mx-auto mb-4 drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]" />

              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1.5 text-[11px] font-extrabold text-gold-light mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {t(`خصومات جديدة تصل إلى ${MAX_DISCOUNT}% لجميع الفئات`, `New discounts up to ${MAX_DISCOUNT}% for all categories`)}
              </span>

              <div className="flex items-center justify-center mb-5">
                <img
                  src={cardsAll}
                  alt={t("بطاقات العضوية", "Membership cards")}
                  className="w-[85%] max-w-sm object-contain rounded-xl shadow-2xl shadow-black/30 animate-float"
                />
              </div>

              <h1 className="text-xl md:text-3xl font-black text-primary-foreground mb-2 drop-shadow-sm">
                {requestType === "renewal" && selectedCardLabel
                  ? t(`تجديد واستبدال ${selectedCardLabel}`, `Renew & replace: ${selectedCardLabel}`)
                  : getTitle()}
              </h1>
              <p className="text-xs md:text-sm text-primary-foreground/70 max-w-md mx-auto">
                {requestType === "renewal"
                  ? t(`أكمل بيانات بطاقتك الحالية لاستبدالها ببطاقة جديدة تمنحك خصومات حتى ${MAX_DISCOUNT}% برسوم ${formatFee(RENEWAL_FEE)} درهم فقط`, `Complete your current card details to swap it for a new card with up to ${MAX_DISCOUNT}% off — only ${formatFee(RENEWAL_FEE)} AED`)
                  : t(`أدخل بياناتك وبيانات أهليتك للفئة لإصدار بطاقتك الجديدة برسوم ${formatFee(currentFee)} درهم — أقل من دقيقتين`, `Enter your details and category eligibility to issue your new card for ${formatFee(currentFee)} AED — under two minutes`)}
              </p>

              {/* Steps indicator */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${s.active ? "bg-gold text-accent-foreground" : "bg-primary-foreground/10 text-primary-foreground/60"}`}>
                      <s.icon className="w-3.5 h-3.5" />
                      {s.label}
                    </div>
                    {i < steps.length - 1 && <div className="w-6 h-px bg-primary-foreground/25" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Wave separator */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 40" fill="none" className="w-full h-6">
              <path d="M0 40V20C240 0 480 0 720 20C960 40 1200 40 1440 20V40H0Z" fill="hsl(var(--background))" />
            </svg>
          </div>
        </div>

        {/* Form + Summary */}
        <div className="container mx-auto px-4 -mt-1">
          <div className="max-w-4xl mx-auto grid lg:grid-cols-[1fr_300px] gap-5 items-start">
            <form onSubmit={handleSubmit} className="space-y-4 order-2 lg:order-1">
              {/* Request type */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-card p-5 space-y-3 animate-fade-up">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                    <RefreshCw className="w-3.5 h-3.5 text-primary" />
                  </span>
                  <span className="text-sm font-bold text-foreground">{t("نوع الطلب", "Request Type")}</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {([
                    { v: "new" as const, title: t("بطاقة جديدة", "New card"), sub: t("لم أحصل على بطاقة من قبل", "I've never had a card"), fee: CATEGORY_CARD_FEES[form.cardType] ?? NEW_CARD_FEE },
                    { v: "renewal" as const, title: t("تجديد واستبدال", "Renew & replace"), sub: t("لدي بطاقة إسعاد حالية", "I already have an Esaad card"), fee: RENEWAL_FEE },
                  ]).map((o) => (
                    <button
                      key={o.v}
                      type="button"
                      onClick={() => setRequestType(o.v)}
                      className={`relative rounded-xl border-2 p-3 text-right transition-all ${requestType === o.v ? "border-primary bg-primary/5 shadow-sm" : "border-border/60 hover:border-primary/40"}`}
                    >
                      {requestType === o.v && (
                        <CheckCircle2 className="absolute top-2 left-2 w-4 h-4 text-primary" />
                      )}
                      <span className="block text-sm font-black text-foreground">{o.title}</span>
                      <span className="block text-[11px] text-muted-foreground mt-0.5">{o.sub}</span>
                      <span className="block text-sm font-black text-gold-dark mt-2">{formatFee(o.fee)} {t("درهم", "AED")}</span>
                    </button>
                  ))}
                </div>
                {requestType === "renewal" ? (
                  <div className="space-y-3 pt-1">
                    <p className="text-[11px] leading-relaxed rounded-lg bg-primary/5 text-primary p-2.5">
                      {t(`لحاملي البطاقات الحالية: استبدل بطاقتك بأي فئة كانت للاستفادة من الخصومات الجديدة التي تصل إلى ${MAX_DISCOUNT}% برسوم ثابتة.`, `For current cardholders: replace your card of any category to unlock the new discounts of up to ${MAX_DISCOUNT}% for a flat fee.`)}
                    </p>
                    <div>
                      <label className={labelClass}>{t("رقم بطاقة إسعاد الحالية", "Current Esaad card number")}</label>
                      <input type="text" value={renewal.previousCardNumber} onChange={(e) => setRenewal({ ...renewal, previousCardNumber: e.target.value })} placeholder={t("المطبوع على بطاقتك", "Printed on your card")} dir="ltr" required className={`${inputClass} text-left`} />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelClass}>{t("تاريخ الانتهاء", "Expiry date")}</label>
                        <div className="grid grid-cols-2 gap-2" dir="ltr">
                          <select
                            value={renewal.previousCardExpiry.split("/")[0] || ""}
                            onChange={(e) => {
                              const year = renewal.previousCardExpiry.split("/")[1] || "";
                              setRenewal({ ...renewal, previousCardExpiry: e.target.value ? `${e.target.value}/${year}` : "" });
                            }}
                            required
                            className={selectClass}
                          >
                            <option value="" disabled>{t("الشهر", "Month")}</option>
                            {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((m) => (
                              <option key={m} value={m}>{m}</option>
                            ))}
                          </select>
                          <select
                            value={renewal.previousCardExpiry.split("/")[1] || ""}
                            onChange={(e) => {
                              const month = renewal.previousCardExpiry.split("/")[0] || "";
                              setRenewal({ ...renewal, previousCardExpiry: month ? `${month}/${e.target.value}` : "" });
                            }}
                            required
                            className={selectClass}
                          >
                            <option value="" disabled>{t("السنة", "Year")}</option>
                            {Array.from({ length: 21 }, (_, i) => String(new Date().getFullYear() - 10 + i).slice(-2)).map((y) => (
                              <option key={y} value={y}>{y}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>{t("سبب التجديد", "Reason")}</label>
                        <select value={renewal.reason} onChange={(e) => setRenewal({ ...renewal, reason: e.target.value })} required className={selectClass}>
                          <option value="" disabled>{t("اختر", "Select")}</option>
                          <option value="ترقية للخصومات الجديدة">{t("ترقية للخصومات الجديدة", "Upgrade to new discounts")}</option>
                          <option value="انتهاء الصلاحية">{t("انتهاء الصلاحية", "Expired")}</option>
                          <option value="بطاقة تالفة">{t("بطاقة تالفة", "Damaged")}</option>
                          <option value="بطاقة مفقودة">{t("بطاقة مفقودة", "Lost")}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Personal Info Section */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-card p-5 space-y-3 animate-fade-up" style={{ animationDelay: "80ms" }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-primary" />
                  </span>
                  <span className="text-sm font-bold text-foreground">{t("البيانات الشخصية", "Personal Information")}</span>
                </div>

                <div>
                  <label className={labelClass}>{t("الاسم الكامل", "Full Name")}</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={t("أدخل اسمك الكامل", "Enter your full name")} required className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>{t("رقم الهاتف", "Phone Number")}</label>
                  <input type="tel" name="mobile" value={form.mobile} onChange={handleChange} placeholder="05XXXXXXXX" dir="ltr" required className={`${inputClass} text-left`} />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {([
                    { side: "front" as const, file: idFront, label: t("صورة الهوية (الأمام)", "ID photo (front)") },
                    { side: "back" as const, file: idBack, label: t("صورة الهوية (الخلف)", "ID photo (back)") },
                  ]).map((s) => (
                    <label
                      key={s.side}
                      className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-4 cursor-pointer transition-all text-center ${s.file ? "border-primary bg-primary/5" : "border-border/60 hover:border-primary/40"}`}
                    >
                      {s.file ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <span className="text-[11px] font-bold text-foreground break-all line-clamp-1">{s.file.name}</span>
                          <span className="text-[10px] text-primary font-semibold">{t("تم الإرفاق — اضغط للتغيير", "Attached — tap to change")}</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-muted-foreground" />
                          <span className="text-[11px] font-bold text-foreground">{s.label}</span>
                          <span className="text-[10px] text-muted-foreground">{t("اضغط لاختيار صورة", "Tap to choose an image")}</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="hidden" onChange={handleIdFile(s.side)} />
                    </label>
                  ))}
                </div>

                <div>
                  <label className={labelClass}>{t("نوع البطاقة", "Card Type")}</label>
                  <select name="cardType" value={form.cardType} onChange={handleChange} required className={selectClass}>
                    <option value="" disabled>{t("اختر نوع البطاقة", "Select card type")}</option>
                    {cardTypes.map((type) => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Category eligibility section */}
              {categoryReq && (
                <div className="bg-card rounded-2xl border border-border/40 shadow-card p-5 space-y-3 animate-fade-up" style={{ animationDelay: "120ms" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {requestType === "renewal" ? t("تأكيد استمرار الأهلية", "Confirm continued eligibility") : t("بيانات الأهلية للفئة", "Category eligibility")}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed rounded-lg bg-primary/5 text-primary p-2.5">
                    <span className="font-bold">{t("شرط الفئة:", "Requirement:")}</span> {t(categoryReq.eligibility.ar, categoryReq.eligibility.en)}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {categoryReq.fields.map((f) => (
                      <div key={f.key}>
                        <label className={labelClass}>{t(f.label.ar, f.label.en)}</label>
                        <input
                          type="text"
                          value={eligibility[f.key] ?? ""}
                          onChange={(e) => setEligibility({ ...eligibility, [f.key]: e.target.value })}
                          placeholder={t(f.placeholder.ar, f.placeholder.en)}
                          dir={f.ltr ? "ltr" : undefined}
                          required={!f.label.ar.includes("اختياري")}
                          className={`${inputClass} ${f.ltr ? "text-left" : ""}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg border border-border/60 p-2.5">
                    <p className="text-[11px] font-bold text-foreground mb-1.5">
                      {requestType === "renewal" ? t("جهّز عند استلام البطاقة الجديدة:", "Have ready on delivery:") : t("المستندات المطلوبة عند الاستلام:", "Documents required on delivery:")}
                    </p>
                    <ul className="space-y-1">
                      {categoryReq.documents.map((d) => (
                        <li key={d.en} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-primary shrink-0" /> {t(d.ar, d.en)}
                        </li>
                      ))}
                      {requestType === "renewal" && (
                        <li className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-primary shrink-0" /> {t("البطاقة القديمة لتسليمها للمندوب (إن وُجدت)", "Your old card to hand to the courier (if available)")}
                        </li>
                      )}
                    </ul>
                  </div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-gold-dark">
                    <Sparkles className="w-3.5 h-3.5" /> {t(categoryReq.perk.ar, categoryReq.perk.en)}
                  </p>
                </div>
              )}

              {/* Address Section */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-card p-5 space-y-3 animate-fade-up" style={{ animationDelay: "160ms" }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                  </span>
                  <span className="text-sm font-bold text-foreground">{t("عنوان التوصيل", "Delivery Address")}</span>
                  <span className="mr-auto text-[10px] font-bold text-primary bg-primary/10 rounded-full px-2 py-0.5">{t("التوصيل مجاني", "Free delivery")}</span>
                </div>

                <div>
                  <label className={labelClass}>{t("الإمارة", "Emirate")}</label>
                  <select name="emirate" value={form.emirate} onChange={handleChange} required className={selectClass}>
                    <option value="" disabled>{t("اختر الإمارة", "Select emirate")}</option>
                    {getEmirates().map((e) => (
                      <option key={e.ar} value={e.ar}>{t(e.ar, e.en)}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className={labelClass}>{t("المدينة", "City")}</label>
                    <select name="city" value={form.city} onChange={handleChange} required disabled={!form.emirate} className={`${selectClass} disabled:opacity-50 disabled:cursor-not-allowed`}>
                      <option value="" disabled>{form.emirate ? t("اختر المدينة", "Select city") : t("اختر الإمارة أولاً", "Select emirate first")}</option>
                      {getCities(form.emirate).map((c) => (
                        <option key={c.ar} value={c.ar}>{t(c.ar, c.en)}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>{t("المنطقة", "Area")}</label>
                    <select name="area" value={form.area} onChange={handleChange} required disabled={!form.city} className={`${selectClass} disabled:opacity-50 disabled:cursor-not-allowed`}>
                      <option value="" disabled>{form.city ? t("اختر المنطقة", "Select area") : t("اختر المدينة أولاً", "Select city first")}</option>
                      {getAreas(form.emirate, form.city).map((a) => (
                        <option key={a.ar} value={a.ar}>{t(a.ar, a.en)}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className={labelClass}>{t("الشارع", "Street")}</label>
                    <input type="text" name="street" value={form.street} onChange={handleChange} placeholder={t("اسم الشارع", "Street name")} required className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>{t("رقم المبنى", "Building Number")}</label>
                    <input type="text" name="building" value={form.building} onChange={handleChange} placeholder={t("رقم المبنى", "Building number")} required className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>{t("ملاحظات إضافية (اختياري)", "Additional Notes (optional)")}</label>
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
                className="w-full py-4 rounded-xl bg-gradient-gold text-accent-foreground font-black text-base hover:opacity-90 transition-all shadow-gold disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  t("جاري الإرسال...", "Submitting...")
                ) : (
                  <>
                    {t("المتابعة إلى الدفع", "Continue to payment")}
                    <ChevronLeft className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <Lock className="w-3 h-3" />
                {t("معلوماتك محمية وتُستخدم فقط لإصدار وتوصيل بطاقتك", "Your information is protected and used only to issue and deliver your card")}
              </p>
            </form>

            {/* Order Summary Sidebar */}
            <aside className="order-1 lg:order-2 lg:sticky lg:top-24 space-y-3 animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-elevated">
                <div className="bg-gradient-navy p-4 text-center">
                  <img src={cardsAll} alt={t("بطاقة إسعاد", "Esaad card")} className="w-40 mx-auto rounded-lg shadow-lg mb-3" />
                  <p className="text-xs font-bold text-primary-foreground/90">{t("ملخص طلبك", "Your order summary")}</p>
                </div>
                <div className="bg-card p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground text-xs">{t("نوع الطلب", "Request type")}</span>
                    <span className="font-bold text-foreground text-xs">
                      {requestType === "renewal" ? t("تجديد واستبدال", "Renew & replace") : t("بطاقة جديدة", "New card")}
                    </span>
                  </div>
                  {selectedCardLabel && (
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground text-xs">{t("الفئة", "Category")}</span>
                      <span className="font-bold text-foreground text-xs text-left max-w-[60%]">{selectedCardLabel}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground text-xs">{t("التوصيل", "Delivery")}</span>
                    <span className="font-bold text-primary text-xs">{t("مجاني", "Free")}</span>
                  </div>
                  <div className="border-t border-border/60 pt-2.5 flex justify-between items-center">
                    <span className="font-bold text-foreground text-xs">{t("الإجمالي", "Total")}</span>
                    <span className="font-black text-gold-dark text-lg">{formatFee(currentFee)} <span className="text-xs">{t("درهم", "AED")}</span></span>
                  </div>
                </div>
              </div>

              {/* Trust badges */}
              <div className="bg-card rounded-2xl border border-border/40 shadow-card p-4 space-y-3">
                {trustItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-gold/15 flex items-center justify-center shrink-0">
                      <item.icon className="w-3.5 h-3.5 text-gold-dark" />
                    </span>
                    <span className="text-[11px] font-bold text-foreground/80">{item.text}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderPage;

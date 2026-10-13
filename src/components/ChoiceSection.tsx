import { ArrowLeft, CreditCard, RefreshCcw, Check } from "lucide-react";
import { Link } from "@/lib/router";
import { useLanguage } from "@/i18n/LanguageProvider";
import { MIN_NEW_CARD_FEE, RENEWAL_FEE, MAX_DISCOUNT, formatFee } from "@/lib/pricing";

const ChoiceSection = () => {
  const { t } = useLanguage();

  const options = [
    {
      to: "/renewal",
      icon: RefreshCcw,
      badge: t("لحاملي البطاقات السابقة", "For existing cardholders"),
      title: t("تجديد البطاقة", "Renew my card"),
      fee: formatFee(RENEWAL_FEE),
      points: [
        t(`تفعيل الخصومات الجديدة حتى ${MAX_DISCOUNT}%`, `Activate new discounts up to ${MAX_DISCOUNT}%`),
        t("رسوم موحدة لأي فئة", "One flat fee for any category"),
        t("توصيل مجاني للبطاقة الجديدة", "Free delivery of the new card"),
      ],
      cta: t("ابدأ التجديد", "Start renewal"),
      featured: true,
    },
    {
      to: "/memberships",
      icon: CreditCard,
      badge: t("للأعضاء الجدد", "For new members"),
      title: t("طلب بطاقة جديدة", "Request a new card"),
      fee: formatFee(MIN_NEW_CARD_FEE),
      feePrefix: t("تبدأ من", "From"),
      points: [
        t("اختر فئة العضوية المناسبة لك", "Choose the membership that fits you"),
        t("رسوم خاصة لكل فئة عضوية", "A dedicated fee for each category"),
        t("خصومات لدى أكثر من 500 شريك", "Discounts at 500+ partners"),
        t("توصيل مجاني لجميع الإمارات", "Free delivery across the UAE"),
      ],
      cta: t("اختر نوع العضوية", "Choose membership"),
      featured: false,
    },
  ];

  return (
    <section id="choose" className="relative bg-pearl py-16 md:py-24">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-black text-gold-dark">{t("ابدأ من هنا", "Start here")}</span>
          <h2 className="mt-3 text-3xl font-black text-foreground md:text-5xl">{t("ماذا تريد أن تفعل؟", "What would you like to do?")}</h2>
          <p className="mt-4 text-muted-foreground">{t("اختر أحد الخيارين وسنرشدك خطوة بخطوة", "Pick one option and we'll guide you step by step")}</p>
        </header>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {options.map((o) => (
            <Link
              key={o.to}
              to={o.to}
              className={`group relative flex flex-col overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 md:p-10 ${
                o.featured ? "bg-gradient-navy text-primary-foreground shadow-gold ring-2 ring-gold" : "border border-border bg-card text-foreground shadow-card hover:border-gold"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ${o.featured ? "bg-gradient-gold text-accent-foreground" : "bg-primary/10 text-primary"}`}>
                  <o.icon size={30} />
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-black ${o.featured ? "bg-gold/20 text-gold" : "bg-primary/10 text-primary"}`}>{o.badge}</span>
              </div>
              <h3 className="mt-6 text-2xl font-black md:text-3xl">{o.title}</h3>
              <p className="mt-2 text-4xl font-black">
                {o.feePrefix && <span className="me-2 text-sm font-bold opacity-70">{o.feePrefix}</span>}
                <span className={o.featured ? "bg-gradient-gold bg-clip-text text-transparent" : "text-primary"}>{o.fee}</span>
                <span className="ms-2 text-base font-bold opacity-70">{t("درهم", "AED")}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {o.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm font-semibold opacity-90">
                    <Check size={18} className={o.featured ? "text-gold" : "text-primary"} />
                    {p}
                  </li>
                ))}
              </ul>
              <span className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-black transition-all ${o.featured ? "bg-gradient-gold text-accent-foreground" : "bg-primary text-primary-foreground"}`}>
                {o.cta}
                <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChoiceSection;

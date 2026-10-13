import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/fazzaa-logo-v4.png";
import cardsImg from "@/assets/cards-showcase.jpg";
import { Link } from "@/lib/router";
import { ArrowLeft, BadgeCheck, Shield, Users, MapPin, ClipboardList } from "lucide-react";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";

const HeroSection = () => {
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t } = useLanguage();

  const stats = [
    { icon: Users, value: "+50K", label: t("عضو نشط", "Active Member") },
    { icon: Shield, value: "+500", label: t("شريك معتمد", "Approved Partner") },
    { icon: MapPin, value: "7", label: t("إمارات", "Emirates") },
  ];

  return (
    <section id="hero" className="hero-scene relative flex min-h-[92svh] items-center overflow-hidden bg-navy pb-16 pt-24 md:min-h-[94svh] md:pb-24 md:pt-28">
      {transitionOverlay}
      <img
        src={heroBg}
        alt=""
        className="hero-backdrop absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/65 to-navy" />
      <div className="hero-grid absolute inset-0 opacity-25" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.8fr)] lg:gap-16">
          {/* Text */}
          <div className="order-1 space-y-5 text-right md:space-y-7">
            <div className="animate-fade-up flex items-center gap-4">
              <img
                src={logo}
                alt={t("فزعة", "Fazaa")}
                className="h-20 w-auto md:h-28"
              />
              <span className="h-10 w-px bg-gold/40" />
              <div className="text-xs font-bold leading-6 text-primary-foreground/65">{t("برنامج الخصومات", "Discount Program")}<br />{t("والامتيازات الإماراتي", "and Emirati Privileges")}</div>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-light/35 px-3.5 py-1.5 text-xs font-bold text-gold-light backdrop-blur-md md:text-sm">
                <BadgeCheck className="h-4 w-4" />
                {t("بطاقة مجانية للمواطنين والمقيمين", "Free card for citizens and residents")}
              </span>
            </div>

            <h1
              className="animate-fade-up text-4xl font-black leading-[1.25] text-primary-foreground md:text-6xl lg:text-7xl"
              style={{ animationDelay: "0.1s" }}
            >
              {t("امتيازات أكثر مع", "More privileges with")}
              <br />
              <span className="text-gradient-gold">{t("بطاقة فزعة", "Fazaa Card")}</span>
            </h1>

            <p
              className="max-w-xl animate-fade-up text-sm leading-7 text-primary-foreground/65 md:text-lg md:leading-8"
              style={{ animationDelay: "0.15s" }}
            >
              {t(
                "أسلوب حياة للسعادة والإيجابية، وخصومات حصرية لدى أكثر من 500 شريك في جميع أنحاء دولة الإمارات.",
                "A lifestyle of happiness and positivity, with exclusive discounts at more than 500 partners across the UAE.",
              )}
            </p>

            <div
              className="grid animate-fade-up grid-cols-1 gap-3 sm:flex"
              style={{ animationDelay: "0.2s" }}
            >
              <Link
                to="/order"
                onClick={(e) => {
                  e.preventDefault();
                  startTransition("/order", {
                    title: t("جاري تجهيز نموذج التسجيل", "Preparing the registration form"),
                    subtitle: t("لحظات وننقلك لصفحة إدخال بياناتك الشخصية", "One moment, we're taking you to the personal details page"),
                    icon: ClipboardList,
                  });
                }}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-gold px-7 py-3.5 text-base font-black text-accent-foreground shadow-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span>{t("اطلب بطاقتك مجاناً", "Order your card for free")}</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <a
                href="#memberships"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary-foreground/25 bg-primary-foreground/5 px-7 py-3.5 text-base font-bold text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:border-gold/50 hover:bg-primary-foreground/10"
              >
                {t("أنواع العضويات", "Membership Types")}
              </a>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-2 border-t border-primary-foreground/10 pt-5 animate-fade-up sm:flex sm:gap-8"
              style={{ animationDelay: "0.3s" }}
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/10 backdrop-blur-sm">
                    <stat.icon className="h-4 w-4 text-gold-light" />
                  </div>
                  <div>
                    <div className="text-lg font-black leading-none text-gold-light md:text-2xl">{stat.value}</div>
                    <div className="mt-1 text-[0.6rem] font-medium text-primary-foreground/45 md:text-xs">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card image */}
          <div
            className="order-2 flex animate-fade-up justify-center"
            style={{ animationDelay: "0.25s" }}
          >
            <div className="hero-card-stage relative w-full max-w-sm md:max-w-lg">
              <div className="absolute inset-x-[12%] bottom-0 h-10 bg-gold/20 blur-2xl" />
              <img
                src={cardsImg}
                alt={t("بطاقات فزعة", "Fazaa Cards")}
                className="relative w-full rounded-xl drop-shadow-2xl animate-float"
                width={1200}
                height={800}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-l from-transparent via-gold/60 to-transparent" />
      <div className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[0.65rem] font-bold text-primary-foreground/35 md:flex">
        <span className="h-px w-10 bg-primary-foreground/20" />
        {t("اكتشف المزايا", "Discover the benefits")}
        <span className="h-px w-10 bg-primary-foreground/20" />
      </div>
    </section>
  );
};

export default HeroSection;

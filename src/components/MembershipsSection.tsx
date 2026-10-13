import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ClipboardList, Sparkles } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "@/lib/router";
import { Button } from "@/components/ui/button";
import { usePageTransition } from "@/components/PageTransition";
import { cn } from "@/lib/utils";
import cardPlatinum from "@/assets/card-platinum.png";
import cardGold from "@/assets/card-gold.png";
import cardSilver from "@/assets/card-silver.png";
import { useLanguage } from "@/i18n/LanguageProvider";

const MembershipsSection = () => {
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t } = useLanguage();
  const autoplay = useRef(Autoplay({ delay: 3200, stopOnInteraction: false }));
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { align: "center", direction: "rtl", loop: true },
    [autoplay.current],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const memberships = [
    {
      image: cardPlatinum,
      name: t("العضوية البلاتينية", "Platinum Membership"),
      description: t(
        "للأسرة الإماراتية التي تضم 4 أبناء فأكثر، أو التي يكون أحد أفرادها من أصحاب الهمم.",
        "For Emirati families with 4 or more children, or families with a member of determination.",
      ),
      eligibility: t("4 أبناء فأكثر أو أصحاب الهمم", "4+ children or people of determination"),
      themeClass: "membership-theme-platinum",
      infoTo: "/cards/platinum",
    },
    {
      image: cardGold,
      name: t("العضوية الذهبية", "Gold Membership"),
      description: t(
        "للأسرة الإماراتية التي تضم من ابن واحد إلى 3 أبناء، مع مزايا وعروض مميزة.",
        "For Emirati families with 1 to 3 children, with special benefits and offers.",
      ),
      eligibility: t("من ابن واحد إلى 3 أبناء", "1 to 3 children"),
      themeClass: "membership-theme-gold",
      infoTo: "/cards/gold",
      popular: true,
    },
    {
      image: cardSilver,
      name: t("العضوية الفضية", "Silver Membership"),
      description: t(
        "للأسرة الإماراتية الجديدة وحديثي الزواج من دون أبناء.",
        "For new Emirati families and newlyweds without children.",
      ),
      eligibility: t("أسرة جديدة من دون أبناء", "New family without children"),
      themeClass: "membership-theme-silver",
      infoTo: "/cards/silver",
    },
  ];

  const quickActions = [
    {
      to: "/order",
      label: t("التسجيل في فزعة", "Register with Fazaa"),
      description: t("ابدأ التسجيل مباشرة", "Start registering right away"),
      className: "bg-gradient-gold text-accent-foreground border-transparent",
    },
    {
      to: "/order?type=family",
      label: t("طلب بطاقة الأسرة", "Order a family card"),
      description: t("للأسر الإماراتية", "For Emirati families"),
      className: "bg-gradient-navy text-primary-foreground border-transparent",
    },
    {
      to: "/order?type=resident",
      label: t("طلب بطاقة للمقيمين", "Order a resident card"),
      description: t("للمقيمين داخل الدولة", "For residents inside the country"),
      className: "bg-card text-foreground border-border",
    },
    {
      to: "/order?type=delivery",
      label: t("طلب توصيل بطاقة", "Request card delivery"),
      description: t("خدمة التوصيل للبطاقة", "Card delivery service"),
      className: "border-gold/30 bg-gold/10 text-gold-dark",
    },
  ];

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="memberships" className="relative overflow-hidden bg-pearl py-16 md:py-24">
      {transitionOverlay}
      <div className="section-watermark right-0 top-6" aria-hidden="true">MEMBERSHIP</div>

      <div className="container relative mx-auto px-4">
        <header className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-black text-gold-dark md:text-sm">
            <Sparkles className="h-4 w-4" />
            {t("برنامج فزعة", "Fazaa Program")}
          </span>
          <h2 className="mt-3 text-3xl font-black leading-tight text-foreground md:text-5xl">{t("أنواع العضويات", "Membership Types")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {t("اختر الفئة الأنسب لأسرتك واستمتع بمزايا فزعة الحصرية", "Choose the category most suitable for your family and enjoy Fazaa's exclusive benefits")}
          </p>
          <div className="mt-5 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-12 bg-gold/30" />
            <span className="h-2 w-2 rounded-full bg-gold shadow-gold" />
            <span className="h-px w-12 bg-gold/30" />
          </div>
        </header>

        <div className="mx-auto max-w-6xl overflow-hidden md:overflow-visible" ref={emblaRef} aria-label={t("أنواع العضويات", "Membership Types")}>
          <div className="flex touch-pan-y items-stretch md:grid md:grid-cols-3 md:gap-5 lg:gap-8">
            {memberships.map((tier, index) => (
              <div key={tier.name} className="min-w-0 flex-[0_0_88%] px-1.5 sm:flex-[0_0_70%] md:px-0">
                <article
                  className={cn(
                    "membership-luxury-card group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card",
                    tier.themeClass,
                    tier.popular ? "border-gold shadow-gold" : "border-border/80 shadow-card",
                  )}
                  style={{ animationDelay: `${index * 120}ms` }}
                >
              <div className="membership-visual relative flex min-h-52 items-center justify-center overflow-hidden bg-navy p-5 sm:min-h-60 md:min-h-52 lg:min-h-60">
                <div className="membership-halo" aria-hidden="true" />
                {tier.popular && (
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-black text-accent-foreground shadow-gold">
                    {t("الأكثر طلباً", "Most Popular")}
                  </span>
                )}
                <img
                  src={tier.image}
                  alt={t(`بطاقة ${tier.name}`, `${tier.name} Card`)}
                  className="membership-luxury-image relative z-[1] h-auto w-full max-w-[17rem]"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 text-right md:p-6">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <h3 className="min-w-0 text-xl font-black text-foreground md:text-2xl">{tier.name}</h3>
                  <span className="shrink-0 rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[0.65rem] font-black text-gold-dark">
                    {t("مجانية", "Free")}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{tier.description}</p>

                <div className="mt-5 flex items-start gap-2 border-y border-border/70 py-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
                    <Check className="h-3 w-3" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold text-muted-foreground">{t("الفئة المناسبة", "Eligible Category")}</p>
                    <p className="mt-0.5 text-xs font-bold leading-5 text-foreground">{tier.eligibility}</p>
                  </div>
                </div>

                <Button asChild className={cn(
                  "mt-5 h-12 w-full rounded-md font-black",
                  tier.popular
                    ? "bg-gold text-accent-foreground hover:bg-primary hover:text-primary-foreground"
                    : "bg-primary text-primary-foreground hover:bg-gold hover:text-accent-foreground",
                )}>
                  <Link to={tier.infoTo}>
                    {t("تفاصيل العضوية", "Membership Details")}
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  </Link>
                </Button>
              </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 md:hidden" aria-label={t("التنقل بين العضويات", "Navigate between memberships")}>
          {memberships.map((tier, index) => (
            <Button
              key={tier.name}
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-5 min-h-5 rounded-full p-0 transition-all duration-300",
                selectedIndex === index ? "w-8 bg-gold hover:bg-gold" : "w-2 bg-border hover:bg-gold/40",
              )}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={t(`عرض ${tier.name}`, `Show ${tier.name}`)}
            />
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {quickActions.map((action) => (
            <Button key={action.to} asChild className={cn(
              "group h-auto min-h-16 justify-between whitespace-normal rounded-lg border px-5 py-3 text-right shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-gold",
              action.className,
            )}>
              <Link
                to={action.to}
                onClick={(event) => {
                  event.preventDefault();
                  startTransition(action.to, {
                    title: action.label,
                    subtitle: t("جاري تجهيز نموذج الطلب المناسب لك...", "Preparing the right order form for you..."),
                    icon: ClipboardList,
                  });
                }}
              >
                <span className="min-w-0">
                  <span className="block text-[0.7rem] font-semibold opacity-75">{action.description}</span>
                  <span className="mt-1 block text-sm font-black">{action.label}</span>
                </span>
                <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipsSection;

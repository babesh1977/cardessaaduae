import { CreditCard, Store, BadgePercent, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const HowItWorksSection = () => {
  const { t } = useLanguage();
  const autoplay = useRef(
    Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: "rtl", align: "start" },
    [autoplay.current]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const steps = [
    { icon: CreditCard, step: "01", title: t("احصل على البطاقة", "Get the card"), description: t("اطلب بطاقة جديدة أو جدّد بطاقتك الحالية عبر الموقع، وتصلك مجاناً إلى عنوانك", "Request a new card or renew your current one online, delivered free to your address") },
    { icon: Store, step: "02", title: t("زُر شركاءنا", "Visit our partners"), description: t("توجّه إلى أي من شركائنا المعتمدين في جميع أنحاء الدولة", "Head to any of our approved partners across the country") },
    { icon: BadgePercent, step: "03", title: t("استمتع بالخصم", "Enjoy the discount"), description: t("أبرز بطاقتك واحصل على خصمك الفوري بدون أي تعقيدات", "Show your card and get your instant discount without any hassle") },
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-navy py-20 text-primary-foreground md:py-28">
      <div className="hero-grid absolute inset-0 opacity-15" />
      <div className="container mx-auto px-4">
        <div className="relative mb-14 text-center">
          <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-4 py-1.5 text-xs font-bold text-gold-light">
            {t("كيف تعمل؟", "How does it work?")}
          </span>
          <h2 className="mt-4 text-3xl font-black md:text-5xl">
            {t("ثلاث خطوات", "Three")} <span className="text-gradient-gold">{t("بسيطة", "simple steps")}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-primary-foreground/55 md:text-base">
            {t("ابدأ التوفير في دقائق معدودة", "Start saving in just a few minutes")}
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto pt-4">
          <div ref={emblaRef} className="overflow-hidden" style={{ direction: "rtl" }}>
            <div className="flex pt-4">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_48%] md:flex-[0_0_33.333%] pl-4"
                >
                  <div className="group relative h-full border border-primary-foreground/10 bg-primary-foreground/5 p-7 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/40 hover:bg-primary-foreground/10">
                    <span className="absolute -top-3 right-1/2 translate-x-1/2 rounded-full bg-gradient-gold px-3 py-1 text-[0.65rem] font-black text-accent-foreground">
                      {t(`خطوة ${item.step}`, `Step ${item.step}`)}
                    </span>
                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg border border-gold/25 bg-navy-light/40 transition-transform duration-500 group-hover:scale-110">
                      <item.icon className="text-gold-light" size={28} />
                    </div>
                    <h3 className="mb-2 text-lg font-black text-primary-foreground">{item.title}</h3>
                    <p className="text-sm leading-7 text-primary-foreground/55">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollNext}
            className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/15 bg-navy-light text-primary-foreground transition-colors hover:border-gold/50 md:-right-6"
            aria-label={t("السابق", "Previous")}
          >
            <ChevronRight size={20} className="text-foreground" />
          </button>
          <button
            onClick={scrollPrev}
            className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary-foreground/15 bg-navy-light text-primary-foreground transition-colors hover:border-gold/50 md:-left-6"
            aria-label={t("التالي", "Next")}
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

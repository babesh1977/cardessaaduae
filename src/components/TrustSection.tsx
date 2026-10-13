import { useCallback, useEffect, useRef, useState } from "react";
import { Shield, Lock, BadgeCheck, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/lib/router";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/i18n/LanguageProvider";

const TrustSection = () => {
  const { t } = useLanguage();
  const trustItems = [
    {
      icon: BadgeCheck,
      title: t("خدمة معتمدة", "Accredited Service"),
      description: t("بطاقة خصومات رسمية مسجّلة في دولة الإمارات العربية المتحدة", "An official discount card registered in the United Arab Emirates"),
    },
    {
      icon: Lock,
      title: t("حماية بياناتك", "Your Data Protection"),
      description: t("تشفير كامل لجميع البيانات وفقاً لأعلى معايير الأمان الدولية", "Full encryption of all data in line with the highest international security standards"),
    },
    {
      icon: Shield,
      title: t("خصوصية تامة", "Complete Privacy"),
      description: t("لا نشارك بياناتك مع أي طرف ثالث بدون موافقتك الصريحة", "We never share your data with any third party without your explicit consent"),
    },
    {
      icon: FileText,
      title: t("شفافية كاملة", "Full Transparency"),
      description: t("جميع الشروط والرسوم واضحة ومعلنة مسبقاً بدون رسوم مخفية", "All terms and fees are clear and disclosed upfront with no hidden charges"),
    },
  ];

  const autoplay = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: "rtl", align: "center" },
    [autoplay.current],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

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

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  return (
    <section className="border-y border-border/50 bg-pearl py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <span className="section-kicker">
            {t("الأمان والثقة", "Security & Trust")}
          </span>
          <h2 className="mt-4 text-3xl font-black text-foreground md:text-5xl">
            {t("لماذا تثق في", "Why trust")} <span className="text-gradient-gold">{t("فزعة", "Fazzaa")}</span>؟
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {t("نلتزم بأعلى معايير الشفافية والأمان لحماية عملائنا", "We adhere to the highest standards of transparency and security to protect our customers")}
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Arrows */}
          <button
            onClick={scrollPrev}
            className="absolute -left-2 md:-left-10 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-accent transition-colors"
            aria-label={t("السابق", "Previous")}
          >
            <ChevronLeft className="h-5 w-5 text-foreground" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute -right-2 md:-right-10 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-accent transition-colors"
            aria-label={t("التالي", "Next")}
          >
            <ChevronRight className="h-5 w-5 text-foreground" />
          </button>

          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {trustItems.map((item, index) => (
                <div
                  key={item.title}
                  className="flex-[0_0_85%] min-w-0 px-2 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <div
                    className={cn(
                       "h-full border border-border bg-card p-7 text-center transition-all duration-500",
                      selectedIndex === index
                        ? "border-gold/40 shadow-lg scale-[1.02]"
                        : "hover:border-gold/20",
                    )}
                  >
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-navy">
                       <item.icon className="text-gold-light" size={26} />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {trustItems.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  selectedIndex === index
                    ? "w-6 bg-gold"
                    : "w-2 bg-border hover:bg-gold/40",
                )}
                aria-label={t(`انتقل إلى ${index + 1}`, `Go to ${index + 1}`)}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground mb-2">
            {t("بطاقة فزعة هي بطاقة خصومات وليست بطاقة مالية أو ائتمانية. الخصومات تعتمد على الشريك التجاري وقد تتغير.", "Fazzaa card is a discount card and not a financial or credit card. Discounts depend on the commercial partner and are subject to change.")}
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/terms" className="text-xs text-primary hover:underline font-medium">
              {t("الشروط والأحكام", "Terms & Conditions")}
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link to="/privacy" className="text-xs text-primary hover:underline font-medium">
              {t("سياسة الخصوصية", "Privacy Policy")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

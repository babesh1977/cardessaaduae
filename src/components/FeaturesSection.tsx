import { ShoppingBag, Utensils, Heart, Car, GraduationCap, Plane, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";

const FeaturesSection = () => {
  const { t } = useLanguage();
  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: "rtl", align: "start" },
    [autoplay.current]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const features = [
    { icon: ShoppingBag, title: t("تسوّق بخصومات", "Discounted Shopping"), description: t("خصومات تصل إلى 50% في أفضل المتاجر والمولات", "Discounts up to 50% at the best shops and malls") },
    { icon: Utensils, title: t("مطاعم ومقاهي", "Restaurants & Cafes"), description: t("عروض حصرية في أشهر المطاعم والكافيهات", "Exclusive offers at the most popular restaurants and cafes") },
    { icon: Heart, title: t("صحة وجمال", "Health & Beauty"), description: t("خصومات على الخدمات الصحية والتجميلية", "Discounts on health and beauty services") },
    { icon: Car, title: t("سيارات وخدمات", "Cars & Services"), description: t("عروض صيانة وخدمات السيارات المتنوعة", "Maintenance offers and various car services") },
    { icon: GraduationCap, title: t("تعليم وتدريب", "Education & Training"), description: t("أسعار خاصة للدورات والبرامج التعليمية", "Special prices for courses and educational programs") },
    { icon: Plane, title: t("سفر وسياحة", "Travel & Tourism"), description: t("خصومات على الفنادق والرحلات السياحية", "Discounts on hotels and tourist trips") },
  ];

  return (
    <section id="features" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="section-watermark left-0 top-8" aria-hidden="true">ESAAD</div>
      <div className="container mx-auto px-4">
        <div className="relative mb-12 text-center md:mb-16">
          <span className="section-kicker">
            {t("المميزات", "Features")}
          </span>
          <h2 className="mt-4 text-3xl font-black text-foreground md:text-5xl">
            {t("عالم من", "A world of")} <span className="text-gradient-gold">{t("الخصومات", "discounts")}</span> {t("والامتيازات", "and privileges")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {t("استمتع بمئات العروض الحصرية في مختلف القطاعات", "Enjoy hundreds of exclusive offers across various sectors")}
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div ref={emblaRef} className="overflow-hidden" style={{ direction: "rtl" }}>
            <div className="flex">
              {features.map((feature) => (
                <div
                  key={feature.title}
                   className="min-w-0 flex-[0_0_88%] pl-4 sm:flex-[0_0_48%] lg:flex-[0_0_33.333%]"
                >
                  <article className="group feature-panel h-full border-t border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-gold/60 hover:shadow-elevated md:p-8">
                    <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-gold-light transition-transform duration-500 group-hover:rotate-3 group-hover:scale-110">
                      <feature.icon className="text-accent-foreground" size={24} />
                    </div>
                    <div className="mb-3 h-px w-8 bg-gold transition-all duration-500 group-hover:w-16" />
                    <h3 className="mb-2 text-xl font-black text-foreground">{feature.title}</h3>
                    <p className="text-sm leading-7 text-muted-foreground">{feature.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollNext}
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-6 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted transition-colors z-10"
            aria-label={t("السابق", "Previous")}
          >
            <ChevronRight size={20} className="text-foreground" />
          </button>
          <button
            onClick={scrollPrev}
            className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-6 w-10 h-10 rounded-full bg-card border border-border shadow-md flex items-center justify-center hover:bg-muted transition-colors z-10"
            aria-label={t("التالي", "Next")}
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

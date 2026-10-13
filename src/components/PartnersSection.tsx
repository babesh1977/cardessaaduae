import { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useLanguage } from "@/i18n/LanguageProvider";

import fabLogo from "@/assets/partners/fab.svg";
import emiratesNbdLogo from "@/assets/partners/emirates-nbd.svg";
import mashreqLogo from "@/assets/partners/mashreq.svg";
import dubaiIslamicBankLogo from "@/assets/partners/dubai-islamic-bank.png";
import adcbLogo from "@/assets/partners/adcb.png";
import nbfLogo from "@/assets/partners/nbf.svg";

const PartnersSection = () => {
  const { t } = useLanguage();

  const partners = [
    {
      name: t("بنك أبوظبي الأول", "First Abu Dhabi Bank"),
      logo: fabLogo,
    },
    {
      name: t("بنك الإمارات دبي الوطني", "Emirates NBD"),
      logo: emiratesNbdLogo,
    },
    {
      name: t("بنك المشرق", "Mashreq Bank"),
      logo: mashreqLogo,
    },
    {
      name: t("بنك دبي الإسلامي", "Dubai Islamic Bank"),
      logo: dubaiIslamicBankLogo,
    },
    {
      name: t("بنك أبوظبي التجاري", "Abu Dhabi Commercial Bank"),
      logo: adcbLogo,
    },
    {
      name: t("بنك الفجيرة الوطني", "National Bank of Fujairah"),
      logo: nbfLogo,
    },
  ];

  const autoplay = useRef(
    Autoplay({
      delay: 2600,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      direction: "rtl",
      align: "start",
    },
    [autoplay.current],
  );

  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-pearl py-20 md:py-24">
      <div className="container mx-auto px-4">
        <span className="section-kicker mx-auto flex w-fit">{t("شبكة موثوقة", "Trusted Network")}</span>
        <h2 className="mt-4 text-center text-3xl font-black text-foreground md:text-5xl">
          {t("شركاء فزعة المعتمدون", "Fazzaa's Accredited Partners")}
        </h2>
        <p className="mb-12 mt-4 text-center text-sm leading-7 text-muted-foreground md:text-base">
          {t("نفتخر بشراكتنا مع أبرز المؤسسات المالية في الإمارات", "We are proud to partner with the leading financial institutions in the UAE")}
        </p>

        <div className="relative mx-auto max-w-6xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-pearl to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-pearl to-transparent"
          />

          <div ref={emblaRef} className="overflow-hidden" aria-label={t("سلايدر شعارات الشركاء", "Partner logos slider")}>
            <div className="flex" style={{ direction: "rtl" }}>
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="min-w-0 flex-[0_0_48%] pl-3 sm:flex-[0_0_35%] md:flex-[0_0_25%] lg:flex-[0_0_18%]"
                >
                  <div className="group flex h-28 items-center justify-center rounded-lg border border-border/60 bg-background p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-elevated">
                    <img
                      src={partner.logo}
                      alt={t(`شعار ${partner.name}`, `${partner.name} logo`)}
                      loading="lazy"
                      className="h-12 w-full object-contain grayscale transition-all duration-500 group-hover:grayscale-0 md:h-14"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;

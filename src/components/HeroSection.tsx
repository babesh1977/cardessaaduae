import s1 from "@/assets/slide-shopping.jpg";
import s2 from "@/assets/slide-dining.jpg";
import s3 from "@/assets/slide-dubai.jpg";
import s4 from "@/assets/slide-family.jpg";
import s5 from "@/assets/slide-resort.jpg";
import { useEffect, useState } from "react";
import logo from "@/assets/esaad-logo-v4.png";
import cardsImg from "@/assets/fazaa-cards-hero.jpg";
import { Link } from "@/lib/router";
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles, BadgeCheck, Shield, Users, MapPin, ClipboardList } from "lucide-react";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";

const HeroSection = () => {
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t } = useLanguage();

  const slides = [
    { img: s4, tag: t("لك ولعائلتك", "For you and your family"), title: t("سعادة عائلتك تبدأ", "Your family's happiness starts"), hl: t("مع بطاقة إسعاد", "with ESAAD Card"), sub: t("وفّر حتى 70% على مشترياتك اليومية", "Save up to 70% on everyday purchases") },
    { img: s1, tag: t("تسوّق بلا حدود", "Shop without limits"), title: t("خصومات حصرية في أرقى", "Exclusive discounts at the finest"), hl: t("مراكز التسوق", "shopping destinations"), sub: t("أكثر من 500 علامة تجارية عالمية ومحلية", "500+ global and local brands") },
    { img: s2, tag: t("تجارب فاخرة", "Luxury experiences"), title: t("استمتع بأفخم المطاعم", "Enjoy the finest restaurants"), hl: t("بأسعار مميزة", "at special prices"), sub: t("عروض حصرية على المطاعم والمقاهي", "Exclusive offers on dining and cafés") },
    { img: s5, tag: t("إجازة أحلامك", "Your dream getaway"), title: t("فنادق ومنتجعات", "Hotels and resorts"), hl: t("بخصومات استثنائية", "at exceptional discounts"), sub: t("إقامات فاخرة في جميع أنحاء الإمارات", "Luxury stays across the UAE") },
    { img: s3, tag: t("سعادتك أولويتنا", "Your happiness first"), title: t("جدّد بطاقتك الآن بـ", "Renew your card now for"), hl: t("4.99 درهم فقط", "only AED 4.99"), sub: t("والتوصيل مجاني لجميع الإمارات", "With free delivery across the UAE") },
  ];
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIdx((i) => (i + 1) % n), 6000);
    return () => clearTimeout(id);
  }, [idx, paused, n]);
  const go = (d: number) => setIdx((i) => (i + d + n) % n);
  const cur = slides[idx];

  const stats = [
    { icon: Users, value: "+50K", label: t("عضو نشط", "Active Member") },
    { icon: Shield, value: "+500", label: t("شريك معتمد", "Approved Partner") },
    { icon: MapPin, value: "7", label: t("إمارات", "Emirates") },
  ];

  return (
    <section id="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="hero-scene relative flex min-h-[92svh] items-center overflow-hidden bg-navy pb-16 pt-24 md:min-h-[94svh] md:pb-24 md:pt-28">
      {transitionOverlay}
      {slides.map((sl, i) => (
        <div key={i} className={`absolute inset-0 overflow-hidden transition-opacity duration-[1500ms] ${i === idx ? "opacity-100" : "opacity-0"}`}>
          <img src={sl.img} alt="" className={`h-full w-full object-cover ${i === idx ? "animate-kenburns" : ""}`} width={1920} height={1088} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-l from-navy/95 via-navy/70 to-navy/30" />
      <div className="hero-grid absolute inset-0 opacity-25" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,0.8fr)] lg:gap-16">
          {/* Text */}
          <div className="order-1 space-y-5 text-right md:space-y-7">
            <div className="animate-fade-up flex items-center gap-4">
              <img
                src={logo}
                alt={t("إسعاد", "ESAAD")}
                className="h-20 w-auto md:h-28"
              />
              <span className="h-10 w-px bg-gold/40" />
              <div className="text-xs font-bold leading-6 text-primary-foreground/65">{t("برنامج الخصومات", "Discount Program")}<br />{t("والامتيازات الإماراتي", "and Emirati Privileges")}</div>
            </div>

            <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-light/35 px-3.5 py-1.5 text-xs font-bold text-gold-light backdrop-blur-md md:text-sm">
                <BadgeCheck className="h-4 w-4" />
                {t("خصومات جديدة حتى 70% — جدّد بطاقتك بـ 4.99 درهم", "New discounts up to 70% — renew for AED 4.99")}
              </span>
            </div>

            <div key={idx} className="space-y-3">
              <span className="animate-hero-text inline-flex items-center gap-2 text-sm font-black tracking-wide text-gold-light md:text-base"><Sparkles className="h-4 w-4" /> {cur.tag}</span>
              <h1 className="animate-hero-text text-4xl font-black leading-[1.25] text-primary-foreground md:text-6xl lg:text-7xl">
                {cur.title}
                <br />
                <span className="text-gradient-gold">{cur.hl}</span>
              </h1>
              <p className="animate-hero-text text-base font-bold text-primary-foreground/80 md:text-xl" style={{ animationDelay: "0.15s" }}>{cur.sub}</p>
            </div>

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
                to="/renewal"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-gold px-7 py-3.5 text-base font-black text-accent-foreground shadow-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span>{t("تجديد البطاقة", "Renew my card")}</span>
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <Link
                to="/memberships"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-primary-foreground/25 bg-primary-foreground/5 px-7 py-3.5 text-base font-bold text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:border-gold/50 hover:bg-primary-foreground/10"
              >
                {t("طلب بطاقة جديدة", "Request a new card")}
              </Link>
            </div>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-2 border-t border-primary-foreground/10 pt-5 animate-fade-up sm:flex sm:gap-8"
              style={{ animationDelay: "0.3s" }}
            >
              {stats.map((stat, i) => (
                <div key={i} className="grid min-w-0 grid-cols-1 justify-items-start gap-2 sm:flex sm:items-center sm:gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/10 backdrop-blur-sm">
                    <stat.icon className="h-4 w-4 text-gold-light" />
                  </div>
                   <div className="min-w-0">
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
                alt={t("بطاقات إسعاد", "ESAAD Cards")}
                className="relative w-full rounded-xl drop-shadow-2xl animate-float"
                width={1200}
                height={800}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-1/2 z-20 flex translate-x-1/2 items-center gap-3 md:right-16 md:translate-x-0">
        <button aria-label="previous" onClick={() => go(-1)} className="glass-dark flex h-9 w-9 items-center justify-center rounded-full text-primary-foreground transition hover:text-gold-light"><ChevronRight className="h-4 w-4" /></button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} aria-label={`slide ${i + 1}`} onClick={() => setIdx(i)} className={`relative h-1.5 overflow-hidden rounded-full bg-primary-foreground/25 transition-all duration-500 ${i === idx ? "w-14" : "w-5"}`}>
              {i === idx && <span key={idx} className={`absolute inset-0 rounded-full bg-gold ${paused ? "" : "animate-slide-progress"}`} />}
            </button>
          ))}
        </div>
        <button aria-label="next" onClick={() => go(1)} className="glass-dark flex h-9 w-9 items-center justify-center rounded-full text-primary-foreground transition hover:text-gold-light"><ChevronLeft className="h-4 w-4" /></button>
        <span className="hidden text-xs font-black text-primary-foreground/60 md:inline">{String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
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

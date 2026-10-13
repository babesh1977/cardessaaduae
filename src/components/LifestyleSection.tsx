import family from "@/assets/slide-family.jpg";
import resort from "@/assets/slide-resort.jpg";
import dining from "@/assets/slide-dining.jpg";
import { Link } from "@/lib/router";
import { ArrowLeft, Crown } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const LifestyleSection = () => {
  const { t } = useLanguage();
  const points = [
    { v: "70%", l: t("خصومات تصل إلى", "Discounts up to") },
    { v: "4.99", l: t("درهم رسوم التجديد", "AED renewal fee") },
    { v: "0", l: t("درهم رسوم التوصيل", "AED delivery fee") },
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 text-primary-foreground md:py-28">
      <div className="hero-grid absolute inset-0 opacity-20" />
      <div className="container relative mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs font-black text-gold-light"><Crown className="h-4 w-4" />{t("أسلوب حياة فاخر", "A luxury lifestyle")}</span>
          <h2 className="text-3xl font-black leading-tight md:text-5xl">
            {t("عِش لحظات السعادة", "Live moments of happiness")}<br />
            <span className="text-gradient-gold">{t("بامتيازات لا مثيل لها", "with unmatched privileges")}</span>
          </h2>
          <p className="max-w-lg leading-8 text-primary-foreground/70">
            {t("من التسوق في أرقى المراكز إلى الإقامة في أفخم المنتجعات والعشاء في أفضل المطاعم — بطاقة إسعاد تفتح لك عالماً من التجارب الراقية بأسعار استثنائية.", "From shopping at the finest malls to staying at luxurious resorts and dining at top restaurants — ESAAD opens a world of refined experiences at exceptional prices.")}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {points.map((p, i) => (
              <div key={i} className="glass-dark rounded-xl p-4 text-center">
                <div className="text-xs text-primary-foreground/60">{p.l}</div>
                <div className="mt-1 text-2xl font-black text-gold-light md:text-3xl">{p.v}</div>
              </div>
            ))}
          </div>
          <Link to="/memberships" className="group inline-flex min-h-12 items-center gap-2 rounded-lg bg-gradient-gold px-7 py-3 font-black text-accent-foreground shadow-gold transition hover:-translate-y-1">
            {t("انضم إلى إسعاد", "Join ESAAD")}<ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
        <div className="grid h-[460px] grid-cols-2 grid-rows-2 gap-4">
          <img src={family} alt={t("عائلة تتسوق", "Family shopping")} loading="lazy" width={1920} height={1088} className="row-span-2 h-full w-full rounded-2xl object-cover lux-border shadow-elevated" />
          <img src={resort} alt={t("منتجع فاخر", "Luxury resort")} loading="lazy" width={1920} height={1088} className="h-full w-full rounded-2xl object-cover lux-border" />
          <img src={dining} alt={t("مطعم فاخر", "Fine dining")} loading="lazy" width={1920} height={1088} className="h-full w-full rounded-2xl object-cover lux-border" />
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;

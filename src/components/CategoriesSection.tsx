import shopping from "@/assets/slide-shopping.jpg";
import dining from "@/assets/slide-dining.jpg";
import hotels from "@/assets/cat-hotels.jpg";
import health from "@/assets/cat-health.jpg";
import fun from "@/assets/cat-entertainment.jpg";
import { useLanguage } from "@/i18n/LanguageProvider";

const CategoriesSection = () => {
  const { t } = useLanguage();
  const cats = [
    { img: shopping, title: t("التسوق والأزياء", "Shopping & Fashion"), off: t("حتى 50%", "Up to 50%"), big: true },
    { img: dining, title: t("المطاعم والمقاهي", "Dining & Cafés"), off: t("حتى 40%", "Up to 40%") },
    { img: hotels, title: t("الفنادق والسفر", "Hotels & Travel"), off: t("حتى 60%", "Up to 60%") },
    { img: health, title: t("الصحة والعيادات", "Health & Clinics"), off: t("حتى 30%", "Up to 30%") },
    { img: fun, title: t("الترفيه والعائلة", "Family & Entertainment"), off: t("حتى 45%", "Up to 45%") },
  ];
  return (
    <section id="categories" className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="section-kicker">{t("فئات الخصومات", "Discount Categories")}</span>
          <h2 className="mt-4 text-3xl font-black text-foreground md:text-5xl">
            {t("سعادة في كل ", "Happiness in every ")}
            <span className="text-gradient-navy">{t("تفاصيل حياتك", "part of your life")}</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            {t("من التسوق إلى السفر، وفّر أكثر مع مئات الشركاء في مختلف القطاعات بالدولة.", "From shopping to travel, save more with hundreds of partners across the UAE.")}
          </p>
        </div>
        <div className="grid auto-rows-[240px] gap-4 md:grid-cols-3 md:auto-rows-[260px]">
          {cats.map((c, i) => (
            <div key={i} className={`group relative overflow-hidden rounded-2xl shadow-card ${c.big ? "md:row-span-2" : ""}`}>
              <img src={c.img} alt={c.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <h3 className="text-xl font-black text-primary-foreground md:text-2xl">{c.title}</h3>
                <span className="rounded-full bg-gradient-gold px-3 py-1 text-xs font-black text-accent-foreground">{c.off}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

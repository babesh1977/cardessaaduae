import p1 from "@/assets/people-1.jpg";
import p2 from "@/assets/people-2.jpg";
import p3 from "@/assets/people-3.jpg";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const items = [
    { img: p1, name: t("خالد المنصوري", "Khalid Al Mansoori"), role: t("عضو البطاقة الذهبية • دبي", "Gold member • Dubai"), text: t("جدّدت بطاقتي بـ 4.99 درهم فقط، ووصلتني لباب البيت خلال أيام. الخصومات على المقاهي والمطاعم وفّرت عليّ الكثير.", "I renewed my card for just AED 4.99 and it arrived at my door within days. The café and restaurant discounts save me a lot.") },
    { img: p2, name: t("مريم الكعبي", "Maryam Al Kaabi"), role: t("عضو البطاقة البلاتينية • أبوظبي", "Platinum member • Abu Dhabi"), text: t("أفضل قرار اتخذته! خصومات حقيقية في أرقى المحلات والعلامات التجارية، والتسجيل كان سهلاً وسريعاً.", "Best decision I made! Real discounts at the finest stores and brands, and registration was quick and easy.") },
    { img: p3, name: t("سعيد الشامسي", "Saeed Al Shamsi"), role: t("بطاقة كبار المواطنين • الشارقة", "Senior citizens card • Sharjah"), text: t("أستخدم البطاقة مع عائلتي في المطاعم والفنادق. خدمة راقية تليق بأهل الإمارات.", "I use the card with my family at restaurants and hotels. A refined service worthy of the UAE.") },
  ];
  return (
    <section id="testimonials" className="relative overflow-hidden bg-pearl py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="section-kicker"><Star className="h-3.5 w-3.5" />{t("آراء أعضائنا", "Member stories")}</span>
          <h2 className="mt-4 text-3xl font-black text-foreground md:text-5xl">
            {t("أكثر من 50 ألف عضو", "More than 50,000 members")} <span className="text-gradient-navy">{t("يثقون بنا", "trust us")}</span>
          </h2>
          <p className="mt-4 text-muted-foreground">{t("تجارب حقيقية من أعضاء يستمتعون بامتيازات إسعاد يومياً.", "Real experiences from members enjoying Esaad privileges every day.")}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it, i) => (
            <article key={i} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated">
              <div className="relative h-60 overflow-hidden">
                <img src={it.img} alt={it.name} loading="lazy" width={816} height={816} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                <div className="absolute bottom-4 right-4 text-primary-foreground">
                  <div className="font-black">{it.name}</div>
                  <div className="text-xs text-gold-light">{it.role}</div>
                </div>
              </div>
              <div className="relative p-6">
                <Quote className="absolute -top-5 left-6 h-10 w-10 rounded-full bg-gradient-gold p-2 text-accent-foreground shadow-gold" />
                <div className="mb-3 flex gap-0.5">{[...Array(5)].map((_, k) => <Star key={k} className="h-4 w-4 fill-gold text-gold" />)}</div>
                <p className="text-sm leading-7 text-muted-foreground">{it.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

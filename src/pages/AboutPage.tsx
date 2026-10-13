import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hero from "@/assets/slide-dubai.jpg";
import family from "@/assets/slide-family.jpg";
import { Link } from "@/lib/router";
import { Heart, Target, Eye, ShieldCheck, Users, Store, MapPin, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useVisitorId } from "@/lib/visitor";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";

const AboutPage = () => {
  const { t } = useLanguage();
  useVisitorPresence(useVisitorId());
  const values = [
    { icon: Heart, title: t("السعادة", "Happiness"), text: t("نؤمن أن السعادة أسلوب حياة، ونعمل لنصنعها في كل تفاصيل يومك.", "We believe happiness is a lifestyle and craft it into every detail of your day.") },
    { icon: ShieldCheck, title: t("الثقة", "Trust"), text: t("شراكات معتمدة وحماية كاملة لبياناتك وفق أعلى المعايير.", "Approved partnerships and full protection of your data to the highest standards.") },
    { icon: Target, title: t("القيمة", "Value"), text: t("خصومات حقيقية تصل إلى 70% تُحدث فرقاً في ميزانيتك.", "Real discounts up to 70% that make a difference to your budget.") },
  ];
  const stats = [
    { icon: Users, v: "+50K", l: t("عضو نشط", "Active members") },
    { icon: Store, v: "+500", l: t("شريك معتمد", "Approved partners") },
    { icon: MapPin, v: "7", l: t("إمارات", "Emirates") },
  ];
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="relative flex min-h-[60svh] items-center overflow-hidden pt-24">
        <img src={hero} alt="" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-navy/95 via-navy/75 to-navy/40" />
        <div className="container relative mx-auto px-4 text-primary-foreground">
          <span className="section-kicker !text-gold-light">{t("من نحن", "About us")}</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight md:text-6xl">
            {t("إسعاد.. برنامج يصنع", "ESAAD.. a program that creates")} <span className="text-gradient-gold">{t("السعادة", "happiness")}</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-primary-foreground/75">{t("برنامج خصومات وامتيازات إماراتي يمنح أعضاءه تجارب راقية وتوفيراً حقيقياً لدى أكثر من 500 شريك في جميع أنحاء الدولة.", "An Emirati discounts and privileges program giving members refined experiences and real savings at 500+ partners nationwide.")}</p>
        </div>
      </section>

      <section className="container mx-auto grid items-center gap-12 px-4 py-20 lg:grid-cols-2">
        <img src={family} alt={t("عائلة إماراتية", "Emirati family")} loading="lazy" width={1920} height={1088} className="h-[420px] w-full rounded-2xl object-cover shadow-elevated" />
        <div className="space-y-6">
          <div className="flex gap-4"><Eye className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" /><div><h2 className="text-2xl font-black">{t("رؤيتنا", "Our vision")}</h2><p className="mt-2 leading-7 text-muted-foreground">{t("أن نكون البرنامج الأول للسعادة والامتيازات في دولة الإمارات.", "To be the leading happiness and privileges program in the UAE.")}</p></div></div>
          <div className="flex gap-4"><Target className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 p-2 text-primary" /><div><h2 className="text-2xl font-black">{t("رسالتنا", "Our mission")}</h2><p className="mt-2 leading-7 text-muted-foreground">{t("تقديم خصومات حصرية وتجارب مميزة تعزز جودة الحياة لأعضائنا وعائلاتهم.", "Delivering exclusive discounts and distinctive experiences that enhance life quality for members and their families.")}</p></div></div>
          <div className="grid grid-cols-3 gap-3 pt-2">
            {stats.map((s, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-4 text-center shadow-card">
                <s.icon className="mx-auto h-5 w-5 text-primary" />
                <div className="mt-2 text-2xl font-black text-primary">{s.v}</div>
                <div className="text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-pearl py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-10 text-center text-3xl font-black md:text-4xl">{t("قيمنا", "Our values")}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-8 shadow-card transition hover:-translate-y-1 hover:shadow-elevated">
                <v.icon className="h-12 w-12 rounded-xl bg-gradient-gold p-3 text-accent-foreground shadow-gold" />
                <h3 className="mt-5 text-xl font-black">{v.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{v.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/memberships" className="inline-flex items-center gap-2 rounded-lg bg-gradient-gold px-8 py-3.5 font-black text-accent-foreground shadow-gold transition hover:-translate-y-1">
              {t("اطلب بطاقتك الآن", "Order your card now")}<ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AboutPage;

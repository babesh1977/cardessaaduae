import { CheckCircle2, ChevronLeft, ClipboardList, Sparkles, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "@/lib/router";
import { cn } from "@/lib/utils";
import { usePageTransition } from "@/components/PageTransition";
import { useVisitorId } from "@/lib/visitor";
import { useRedirectListener } from "@/hooks/useRedirectListener";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { membershipTiers, type MembershipTier } from "@/data/membershipTiers";
import { useLanguage } from "@/i18n/LanguageProvider";

const CardInfoPage = ({ tier }: { tier: MembershipTier }) => {
  const visitorId = useVisitorId();
  useRedirectListener(visitorId);
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t, lang } = useLanguage();

  const others = membershipTiers.filter((other) => other.slug !== tier.slug);
  const orderTo = `/order?type=${tier.slug}`;

  const tierName = tier.name[lang];

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {transitionOverlay}
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto max-w-5xl px-4">
          <nav className="mb-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-gold">{t("الرئيسية", "Home")}</Link>
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="font-semibold text-foreground">{tierName}</span>
          </nav>

          <div className="grid items-start gap-6 md:grid-cols-2">
            <div className={cn("membership-card-shell", tier.themeClass)}>
              <div className="membership-surface p-4 md:p-6">
                <div className="membership-sheen" />
                <div className="membership-image-wrap">
                  <div className="membership-image-frame">
                    <img src={tier.image} alt={tierName} className="membership-card-image" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              {tier.popular && (
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-gold px-3 py-1 text-xs font-bold text-accent-foreground">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t("الأكثر طلباً", "Most Popular")}
                </span>
              )}
              <h1 className="text-3xl font-black text-foreground md:text-4xl">{tierName}</h1>
              <p className="mt-2 text-sm leading-7 text-muted-foreground md:text-base">{tier.eligibility[lang]}</p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-sm font-black text-gold-dark">
                  {tier.price[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
                  <Truck className="h-3.5 w-3.5" />
                  {t("رسوم توصيل 5 درهم عبر أرامكس", "5 AED delivery fee via Aramex")}
                </span>
              </div>

              <div className="mt-5 rounded-2xl border border-border/60 bg-card p-4 md:p-5">
                <h2 className="text-lg font-black text-foreground">{t("مزايا العضوية", "Membership benefits")}</h2>
                <ul className="mt-3 space-y-2.5">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit.ar} className="flex items-start gap-2 text-sm leading-6 text-foreground/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{benefit[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={orderTo}
                onClick={(e) => {
                  e.preventDefault();
                  startTransition(orderTo, {
                    title: t(`طلب ${tierName}`, `Request ${tierName}`),
                    subtitle: t("جاري تجهيز نموذج الطلب المناسب لك...", "Preparing the right application form for you..."),
                    icon: ClipboardList,
                  });
                }}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-gold px-5 py-3.5 text-sm font-black text-accent-foreground shadow-gold transition-all duration-300 hover:-translate-y-0.5"
              >
                {t(`اطلب ${tierName}`, `Order ${tierName}`)}
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <section className="mt-8 rounded-2xl border border-border/60 bg-card p-4 md:p-6">
            <h2 className="text-lg font-black text-foreground">{t("تفاصيل البطاقة", "Card details")}</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {tier.details.map((detail) => (
                <div
                  key={detail.label.ar}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-muted/40 px-4 py-3"
                >
                  <dt className="text-xs font-bold text-muted-foreground">{detail.label[lang]}</dt>
                  <dd className="text-sm font-black text-foreground">{detail.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8">
            <h2 className="mb-3 text-lg font-black text-foreground">{t("عضويات أخرى", "Other memberships")}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to={`/cards/${other.slug}`}
                  className="group rounded-xl border border-border/60 bg-card px-4 py-3.5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold"
                >
                  <span className="text-xs font-semibold text-muted-foreground">{other.tagline[lang]}</span>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-foreground">{other.shortName[lang]}</span>
                    <ChevronLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CardInfoPage;

import { ArrowLeft, ArrowRight, BadgePercent, CheckCircle2, ChevronDown, ChevronLeft, ClipboardList, FileCheck2, Globe2, HelpCircle, RefreshCcw, Sparkles, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "@/lib/router";
import { cn } from "@/lib/utils";
import { usePageTransition } from "@/components/PageTransition";
import { useVisitorId } from "@/lib/visitor";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { membershipTiers, type MembershipTier } from "@/data/membershipTiers";
import { useLanguage } from "@/i18n/LanguageProvider";

const CardInfoPage = ({ tier }: { tier: MembershipTier }) => {
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t, lang, dir } = useLanguage();

  const others = membershipTiers.filter((other) => other.slug !== tier.slug);
  const orderTypeBySlug: Record<string, string> = {
    gold: "gov-employees",
    platinum: "retirees",
    silver: "people-of-determination",
    seniors: "seniors",
    "golden-visa": "golden-visa",
    "citizen-employees": "citizen-employees",
    "resident-employees": "resident-employees",
  };
  const orderTo = `/order?type=${orderTypeBySlug[tier.slug] ?? tier.slug}&request=new`;
  const renewTo = `/order?type=${orderTypeBySlug[tier.slug] ?? tier.slug}&request=renewal`;
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const tierName = tier.name[lang];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      {transitionOverlay}
      <Navbar />
      <main>
        {/* ===== Premium hero ===== */}
        <section className="relative isolate overflow-hidden bg-navy pt-20 sm:pt-24">
          <div className="pointer-events-none absolute -top-32 end-[-10%] h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 start-[-8%] h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
          <div className="container mx-auto grid items-center gap-8 px-5 pb-10 pt-6 sm:gap-10 sm:px-8 sm:pb-14 sm:pt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-20">
            <div>
              <nav aria-label={t("مسار الصفحة", "Breadcrumb")} className="mb-6 flex items-center gap-2 text-xs font-semibold text-primary-foreground/70">
                <Link to="/" className="transition-colors hover:text-gold">{t("الرئيسية", "Home")}</Link>
                <ChevronLeft size={14} className="shrink-0 rtl:rotate-0 ltr:rotate-180" />
                <Link to="/memberships" className="transition-colors hover:text-gold">{t("العضويات", "Memberships")}</Link>
                <ChevronLeft size={14} className="shrink-0 rtl:rotate-0 ltr:rotate-180" />
                <span className="text-primary-foreground">{tier.shortName[lang]}</span>
              </nav>

              {tier.popular && (
                <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-gold px-3.5 py-1.5 text-xs font-black text-accent-foreground shadow-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t("الأكثر طلباً", "Most Popular")}
                </span>
              )}
              <h1 className="text-2xl font-black leading-snug text-primary-foreground sm:text-4xl lg:text-5xl">{tierName}</h1>
              <p className="mt-2 text-sm font-bold text-gold sm:mt-3 sm:text-lg">{tier.tagline[lang]}</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-primary-foreground/80 sm:mt-4 sm:text-base sm:leading-8">{tier.eligibility[lang]}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-2.5">
                <span className="rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-base font-black text-gold">
                  {tier.price[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3.5 py-1.5 text-xs font-bold text-primary-foreground/85">
                  <Truck className="h-3.5 w-3.5" />
                  {t("توصيل مجاني", "Free delivery")}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3.5 py-1.5 text-xs font-bold text-primary-foreground/85">
                  <RefreshCcw className="h-3.5 w-3.5" />
                  {t("التجديد 4.99 درهم", "Renewal AED 4.99")}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-gold px-7 py-3.5 text-sm font-black text-accent-foreground shadow-gold transition-all duration-300 hover:-translate-y-0.5"
                >
                  {t("اطلب هذه البطاقة", "Order this card")}
                  <Arrow className="h-4 w-4" />
                </Link>
                <Link
                  to={renewTo}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/30 px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                >
                  {t("لديك البطاقة؟ جدّدها", "Have it? Renew it")}
                </Link>
              </div>
            </div>

            <div className={cn("membership-card-shell mx-auto w-full max-w-md", tier.themeClass)}>
              <div className="membership-surface p-4 md:p-6">
                <div className="membership-sheen" />
                <div className="membership-image-wrap">
                  <div className="membership-image-frame">
                    <img src={tier.image} alt={tierName} className="membership-card-image" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Benefits ===== */}
        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-5 sm:px-8">
            <p className="text-xs font-black text-primary">{t("لماذا هذه العضوية؟", "WHY THIS MEMBERSHIP")}</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">{t("مزايا العضوية", "Membership benefits")}</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tier.benefits.map((benefit) => (
                <div key={benefit.ar} className="group flex items-start gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-gold sm:block sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:h-11 sm:w-11">
                    <CheckCircle2 size={20} />
                  </span>
                  <p className="text-sm font-semibold leading-7 text-foreground/90 sm:mt-4">{benefit[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Documents + details ===== */}
        <section className="bg-pearl py-12 sm:py-16">
          <div className="container mx-auto grid items-start gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="text-xs font-black text-primary">{t("جهّز أوراقك", "GET READY")}</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">{t("المستندات المطلوبة", "Required documents")}</h2>
              <ul className="mt-6 space-y-3">
                {tier.documents.map((doc) => (
                  <li key={doc.ar} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card px-4 py-3.5 shadow-card">
                    <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm font-semibold leading-7 text-foreground/90">{doc[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-black text-primary">{t("بالتفصيل", "IN DETAIL")}</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">{t("تفاصيل البطاقة", "Card details")}</h2>
              <dl className="mt-6 space-y-3">
                {tier.details.map((detail) => (
                  <div key={detail.label.ar} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-card px-4 py-3.5 shadow-card">
                    <dt className="text-xs font-bold text-muted-foreground">{detail.label[lang]}</dt>
                    <dd className="text-sm font-black text-foreground">{detail.value[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ===== Usage strip ===== */}
        <section className="py-12 sm:py-16">
          <div className="container mx-auto grid gap-8 px-5 sm:grid-cols-3 sm:px-8">
            {[
              { icon: BadgePercent, title: t("خصومات فورية", "Instant discounts"), desc: t("أبرز بطاقتك أو تطبيق إسعاد عند الدفع لدى آلاف الشركاء.", "Show your card or the ESAAD app at checkout with thousands of partners.") },
              { icon: Globe2, title: t("داخل الدولة وخارجها", "In the UAE and abroad"), desc: t("مزاياك ترافقك في السفر لدى شركاء إسعاد حول العالم.", "Your benefits travel with you at ESAAD partners worldwide.") },
              { icon: RefreshCcw, title: t("تجديد سنوي ميسّر", "Easy annual renewal"), desc: t("جدّد بطاقتك بـ 4.99 درهم فقط مع توصيل مجاني.", "Renew for just AED 4.99 with free delivery.") },
            ].map((item) => (
              <div key={item.title} className="border-t border-border pt-6">
                <item.icon size={28} className="text-primary" />
                <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== FAQs ===== */}
        <section className="border-t border-border py-12 sm:py-16">
          <div className="container mx-auto max-w-3xl px-5 sm:px-8">
            <div className="text-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <HelpCircle size={24} />
              </span>
              <p className="mt-4 text-xs font-black text-primary">{t("لديك سؤال؟", "GOT A QUESTION?")}</p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">{t("الأسئلة الشائعة", "Frequently asked questions")}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {t(`إجابات واضحة عن الأهلية والتجديد والتوصيل الخاصة بـ${tier.shortName[lang]}.`, `Clear answers about eligibility, renewal, and delivery for ${tier.shortName.en}.`)}
              </p>
            </div>
            <div className="mt-8 space-y-3">
              {tier.faqs.map((faq, index) => (
                <details
                  key={faq.q.ar}
                  className="group rounded-2xl border border-border/60 bg-card shadow-card transition-colors open:border-primary/40"
                  {...(index === 0 ? { open: true } : {})}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-black text-foreground [&::-webkit-details-marker]:hidden">
                    {faq.q[lang]}
                    <ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-8 text-muted-foreground">{faq.a[lang]}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Other memberships ===== */}
        <section className="border-t border-border bg-pearl py-12 sm:py-16">
          <div className="container mx-auto px-5 sm:px-8">
            <h2 className="text-2xl font-black sm:text-3xl">{t("عضويات أخرى", "Other memberships")}</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to={`/cards/${other.slug}`}
                  className="group rounded-xl border border-border/60 bg-card px-4 py-3.5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-gold"
                >
                  <span className="text-xs font-semibold text-muted-foreground">{other.tagline[lang]}</span>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-black text-foreground">{other.shortName[lang]}</span>
                    <ChevronLeft className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-1 rtl:rotate-0 ltr:rotate-180" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="bg-navy py-10 text-primary-foreground">
          <div className="container mx-auto grid items-center gap-5 px-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-8">
            <div className="min-w-0">
              <h2 className="text-xl font-black sm:text-2xl">{t("جاهز للانضمام إلى عالم إسعاد؟", "Ready to join the world of ESAAD?")}</h2>
              <p className="mt-2 text-sm leading-7 text-primary-foreground/75">{t("أكمل طلبك في دقائق، وتصلك بطاقتك إلى عنوانك مع توصيل مجاني.", "Complete your request in minutes — your card arrives at your address with free delivery.")}</p>
            </div>
            <Link
              to={orderTo}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-gold px-7 py-3.5 text-sm font-black text-accent-foreground shadow-gold transition-all duration-300 hover:-translate-y-0.5"
            >
              {t("ابدأ طلبك الآن", "Start your request")}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* ===== Sticky mobile order bar ===== */}
      <div className="sticky bottom-0 z-40 border-t border-border bg-card/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-muted-foreground">{tier.shortName[lang]}</p>
            <p className="text-sm font-black text-primary">{tier.price[lang]}</p>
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
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-gold px-5 py-3 text-sm font-black text-accent-foreground shadow-gold"
          >
            {t("اطلب الآن", "Order now")}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CardInfoPage;

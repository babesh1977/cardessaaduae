import { ArrowLeft, ArrowRight, BadgePercent, Check, ChevronLeft, CreditCard, RefreshCcw, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryPicker from "@/components/CategoryPicker";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "@/lib/router";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useVisitorId } from "@/lib/visitor";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { formatFee, getRequestFee, MAX_DISCOUNT, MIN_NEW_CARD_FEE, type RequestType } from "@/lib/pricing";
import dubaiPhotoSrc from "@/assets/cards-showcase.jpg";
const dubaiPhoto = { url: dubaiPhotoSrc };
import resortPhotoSrc from "@/assets/hero-bg.jpg";
const resortPhoto = { url: resortPhotoSrc };
import cardImage from "@/assets/card-esaad-green.png";

export default function CardJourneyPage({ request }: { request: RequestType }) {
  const { t, dir } = useLanguage();
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const renewal = request === "renewal";
  const fee = formatFee(getRequestFee(request));
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const title = renewal ? t("تجديد بطاقة إسعاد", "Renew your ESAAD card") : t("بطاقة إسعاد الجديدة", "Your new ESAAD card");
  const benefits = [
    { icon: BadgePercent, title: t(`خصومات تصل إلى ${MAX_DISCOUNT}%`, `Discounts up to ${MAX_DISCOUNT}%`), desc: t("في التسوق والمطاعم والفنادق والترفيه، لتستمتع أكثر بتفاصيل يومك.", "More to enjoy in shopping, dining, hotels and entertainment.") },
    renewal
      ? { icon: CreditCard, title: t("رسوم واحدة لجميع الفئات", "One fee for every category"), desc: t(`رسوم التجديد ${fee} درهم، مهما كانت فئة بطاقتك.`, `Renewal costs ${fee} AED, regardless of your card category.`) }
      : { icon: CreditCard, title: t("رسوم خاصة لكل فئة", "A dedicated fee per category"), desc: t(`رسوم البطاقة الجديدة تبدأ من ${formatFee(MIN_NEW_CARD_FEE)} درهم وتختلف حسب فئة العضوية.`, `New card fees start at ${formatFee(MIN_NEW_CARD_FEE)} AED and vary by membership category.`) },
    { icon: Truck, title: t("التوصيل علينا", "Delivery is on us"), desc: t("بطاقتك تصلك إلى عنوانك في جميع إمارات الدولة دون رسوم توصيل.", "Your card is delivered to your address across the UAE with no delivery fee.") },
  ];
  const questions = renewal ? [
    [t("لماذا يجب تجديد بطاقتي؟", "Why should I renew my card?"), t(`التجديد والاستبدال مطلوبان لحاملي بطاقات إسعاد السابقة للحصول على الخصومات الجديدة التي تصل إلى ${MAX_DISCOUNT}%، بغض النظر عن فئة البطاقة.`, `Existing ESAAD cardholders need renewal and replacement to access new discounts up to ${MAX_DISCOUNT}%, regardless of category.`)],
    [t("ما المعلومات المطلوبة للتجديد؟", "What information is needed for renewal?"), t("اختر فئة بطاقتك الحالية، ثم أكمل بيانات الطلب ومعلومات البطاقة السابقة وعنوان التوصيل.", "Choose your current card category, then complete your details, previous card information and delivery address.")],
    [t("هل تختلف الرسوم حسب الفئة؟", "Does the fee vary by category?"), t(`لا، رسوم التجديد والاستبدال ${fee} درهم لأي فئة، والتوصيل مجاني.`, `No. Renewal and replacement cost ${fee} AED for every category, with free delivery.`)],
  ] : [
    [t("كيف أختار فئة عضويتي؟", "How do I choose my membership category?"), t("اختر الفئة التي تنطبق على وضعك من الفئات المتاحة، ثم أكمل معلوماتك في صفحة الطلب.", "Select the category that applies to you, then complete your details on the order page.")],
    [t("كم تبلغ رسوم البطاقة الجديدة؟", "How much does a new card cost?"), t(`تختلف الرسوم حسب الفئة وتبدأ من ${formatFee(MIN_NEW_CARD_FEE)} درهم، مع توصيل مجاني. يظهر سعر فئتك بجوار كل بطاقة.`, `Fees vary by category, starting at ${formatFee(MIN_NEW_CARD_FEE)} AED with free delivery. Your category's price appears next to each card.`)],
    [t("لدي بطاقة إسعاد بالفعل، ماذا أختار؟", "I already have an ESAAD card. What should I choose?"), t("اختر تجديد البطاقة بدلاً من طلب بطاقة جديدة؛ رسوم التجديد 4.99 درهم لأي فئة.", "Choose card renewal rather than a new card; renewal costs 4.99 AED for every category.")],
  ];

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Navbar />
      <main>
        <section className={`journey-hero relative isolate overflow-hidden bg-navy ${renewal ? "journey-hero-renewal" : "journey-hero-new"}`}>
          <img src={renewal ? resortPhoto.url : dubaiPhoto.url} alt={renewal ? t("منتجع بمسبح وحدائق نخيل", "Resort with a pool and palm gardens") : t("أفق مدينة دبي وبرج خليفة", "Dubai skyline and Burj Khalifa")} className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div className="journey-photo-shade absolute inset-0 -z-10" />
          <div className="container mx-auto px-5 pb-10 pt-24 sm:px-8 sm:pb-12 sm:pt-32 lg:pt-36">
            <nav aria-label={t("مسار الصفحة", "Breadcrumb")} className="mb-8 flex items-center gap-2 text-xs font-semibold text-primary-foreground/75">
              <Link to="/" className="hover:text-gold">{t("الرئيسية", "Home")}</Link><ChevronLeft size={14} className="shrink-0 rtl:rotate-0 ltr:rotate-180" /><span>{renewal ? t("تجديد البطاقة", "Card renewal") : t("طلب بطاقة جديدة", "New card")}</span>
            </nav>
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-gold"><span className="h-px w-8 bg-gold" />{renewal ? t("بطاقتك تتجدد، ومزاياك تتسع", "A renewed card. More to enjoy.") : t("عضويتك في عالم إسعاد", "Your membership in the world of ESAAD")}</span>
              <h1 className="mt-4 text-4xl font-black leading-tight text-primary-foreground sm:text-5xl lg:text-6xl">{title}</h1>
              <p className="mt-5 max-w-lg text-base leading-8 text-primary-foreground/85 sm:text-lg">{renewal ? t(`جدّد واستبدل بطاقتك الحالية، مهما كانت فئتها، للاستفادة من الخصومات الجديدة التي تصل إلى ${MAX_DISCOUNT}%.`, `Renew and replace your existing card, whatever its category, to access new discounts up to ${MAX_DISCOUNT}%.`) : t("اختر فئة عضويتك وابدأ طلب بطاقتك. امتيازات في التسوق والإقامة والمطاعم، لتمنح يومك مزيداً من السعادة.", "Choose your membership category and request your card. Enjoy privileges in shopping, stays and dining that bring more happiness to your day.")}</p>
              <div className="mt-6 flex items-baseline gap-2 text-primary-foreground">{!renewal && <span className="text-sm font-bold text-primary-foreground/80">{t("تبدأ من", "From")}</span>}<span className="text-4xl font-black sm:text-5xl" dir="ltr">{renewal ? fee : formatFee(MIN_NEW_CARD_FEE)}</span><span className="text-sm font-bold">{t("درهم", "AED")}</span><span className="ms-3 border-s border-primary-foreground/30 ps-4 text-sm text-primary-foreground/80">{renewal ? t("لجميع الفئات • توصيل مجاني", "All categories · Free delivery") : t("حسب الفئة • توصيل مجاني", "Varies by category · Free delivery")}</span></div>
              <Button asChild variant="secondary" size="lg" className="mt-7 h-12 w-full gap-3 text-base font-black sm:w-auto"><a href="#pick-card">{renewal ? t("اختر بطاقتك للتجديد", "Choose your card to renew") : t("اختر فئة عضويتك", "Choose your membership")}<Arrow /></a></Button>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-2 border-t border-primary-foreground/25 pt-5 text-primary-foreground/85 sm:mt-12 sm:gap-6">
              {[t("01 · اختيار الفئة", "01 · Category"), t("02 · معلومات الطلب", "02 · Your details"), t("03 · إكمال الدفع", "03 · Payment")].map((step, index) => <span key={step} className={`text-xs font-bold sm:text-sm ${index === 0 ? "text-gold" : ""}`}>{step}</span>)}
            </div>
          </div>
        </section>

        <section id="pick-card" className="scroll-mt-20 py-12 sm:py-16">
          <div className="container mx-auto px-5 sm:px-8">
            <header className="mb-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div className="min-w-0"><p className="text-xs font-black text-primary">{t("الفئات المتاحة", "AVAILABLE CATEGORIES")}</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">{renewal ? t("أي بطاقة تريد تجديدها؟", "Which card would you like to renew?") : t("اختر العضوية المناسبة لك", "Find your membership")}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{renewal ? t("اختر فئة بطاقتك الحالية للمتابعة إلى طلب التجديد والاستبدال.", "Select your current category to continue with renewal and replacement.") : t("اختر الفئة التي تنطبق عليك للمتابعة إلى معلومات الطلب.", "Select the category that applies to you to continue with your order details.")}</p></div>
              <span className="flex items-center gap-2 text-sm font-bold text-primary"><Check size={17} />{renewal ? <>{fee} {t("درهم لأي فئة", "AED for every category")}</> : t("سعر خاص لكل فئة", "A dedicated price per category")}</span>
            </header>
            <CategoryPicker request={request} />
          </div>
        </section>

        {renewal && <section className="border-y border-border bg-pearl py-10"><div className="container mx-auto grid gap-5 px-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:px-8"><RefreshCcw className="text-primary" size={32} /><div className="max-w-3xl"><h2 className="text-xl font-black sm:text-2xl">{t("بطاقة سابقة؟ التجديد هو خطوتك التالية", "Already a cardholder? Renewal is your next step")}</h2><p className="mt-3 text-sm leading-8 text-muted-foreground">{t(`للحصول على باقة الخصومات الجديدة التي تصل إلى ${MAX_DISCOUNT}%، يجب على كل من سبق له الحصول على بطاقة إسعاد تقديم طلب استبدال وتجديد. يشمل ذلك جميع فئات البطاقات برسوم موحّدة ${fee} درهم وتوصيل مجاني.`, `To access the new discount package of up to ${MAX_DISCOUNT}%, all previous ESAAD cardholders must request replacement and renewal. This applies to every category, at a flat fee of ${fee} AED with free delivery.`)}</p></div></div></section>}

        <section className="py-12 sm:py-16"><div className="container mx-auto px-5 sm:px-8"><p className="text-xs font-black text-primary">{t("مزايا ترافقك", "PRIVILEGES THAT GO WITH YOU")}</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">{renewal ? t("جدّد بطاقتك، واستمتع بالمزيد", "Renew your card. Enjoy more.") : t("بطاقة واحدة، تجارب أكثر", "One card. More experiences.")}</h2><div className="mt-8 grid gap-8 sm:grid-cols-3">{benefits.map((benefit) => <div key={benefit.title} className="border-t border-border pt-6"><benefit.icon size={28} className="text-primary" /><h3 className="mt-4 text-lg font-black">{benefit.title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{benefit.desc}</p></div>)}</div></div></section>

        <section className="bg-pearl py-12 sm:py-16"><div className="container mx-auto grid items-start gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-20"><div><p className="text-xs font-black text-primary">{t("كل ما تحتاج معرفته", "GOOD TO KNOW")}</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">{t("أسئلة شائعة", "Frequently asked questions")}</h2><img src={cardImage} alt={t("بطاقة إسعاد الخضراء", "Green ESAAD card")} loading="lazy" className="mt-8 hidden w-60 max-w-full lg:block" /></div><Accordion type="single" collapsible className="min-w-0">{questions.map(([question, answer], index) => <AccordionItem key={question} value={`question-${index}`}><AccordionTrigger className="gap-4 py-5 text-start text-base font-bold hover:no-underline">{question}</AccordionTrigger><AccordionContent className="text-sm leading-8 text-muted-foreground">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

        <section className="bg-navy py-9 text-primary-foreground"><div className="container mx-auto grid items-center gap-5 px-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:px-8"><div className="min-w-0"><h2 className="text-xl font-black">{renewal ? t("ليس لديك بطاقة إسعاد بعد؟", "Don't have an ESAAD card yet?") : t("لديك بطاقة إسعاد بالفعل؟", "Already have an ESAAD card?")}</h2><p className="mt-2 text-sm leading-7 text-primary-foreground/75">{renewal ? t(`اطلب بطاقتك الأولى ابتداءً من ${formatFee(MIN_NEW_CARD_FEE)} درهم مع توصيل مجاني.`, `Request your first card from ${formatFee(MIN_NEW_CARD_FEE)} AED with free delivery.`) : t("جدّد واستبدل بطاقتك بـ 4.99 درهم، مهما كانت فئتها.", "Renew and replace your card for 4.99 AED, whatever its category.")}</p></div><Button asChild variant="secondary" size="lg" className="h-12 font-black"><Link to={renewal ? "/memberships" : "/renewal"}>{renewal ? t("طلب بطاقة جديدة", "Request a new card") : t("تجديد البطاقة", "Renew my card")}<Arrow /></Link></Button></div></section>
      </main>
      <Footer />
    </div>
  );
}
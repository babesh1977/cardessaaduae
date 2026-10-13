import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/i18n/LanguageProvider";

const FAQSection = () => {
  const { t } = useLanguage();

  const faqs = [
    {
      question: t("ما هي بطاقة فزعة؟", "What is the Fazzaa card?"),
      answer: t(
        "بطاقة فزعة هي بطاقة خصومات وامتيازات تمنح حاملها عروضاً حصرية لدى مئات الشركاء المعتمدين في مختلف القطاعات داخل دولة الإمارات العربية المتحدة.",
        "The Fazzaa card is a discounts and privileges card that gives its holder exclusive offers from hundreds of accredited partners across various sectors within the United Arab Emirates.",
      ),
    },
    {
      question: t("من يحق له الحصول على بطاقة فزعة؟", "Who is eligible for the Fazzaa card?"),
      answer: t(
        "يحق لجميع المواطنين الإماراتيين والمقيمين في دولة الإمارات الحصول على بطاقة فزعة. نوع العضوية (فضية، ذهبية، بلاتينية) يعتمد على عدد أفراد الأسرة.",
        "All UAE citizens and residents are eligible for the Fazzaa card. The membership type (Silver, Gold, Platinum) depends on the number of family members.",
      ),
    },
    {
      question: t("كيف أحصل على البطاقة؟", "How do I get the card?"),
      answer: t(
        "يمكنك التسجيل عبر موقعنا الإلكتروني وتعبئة نموذج الطلب، البطاقة مجانية ويتم دفع رسوم التوصيل عبر أرامكس فقط (5 درهم)، وسيتم توصيل البطاقة إلى عنوانك.",
        "You can register on our website and fill out the application form. The card is free, and you only pay the Aramex delivery fee (5 AED); the card will then be delivered to your address.",
      ),
    },
    {
      question: t("كم تبلغ رسوم البطاقة؟", "How much does the card cost?"),
      answer: t(
        "البطاقة مجانية بالكامل، وتُدفع فقط رسوم التوصيل عبر شركة أرامكس بقيمة 5 درهم إماراتي، بدون أي رسوم إضافية مخفية.",
        "The card is completely free; you only pay a 5 AED Aramex delivery fee, with no hidden additional charges.",
      ),
    },
    {
      question: t("ما هي أنواع العضويات المتاحة؟", "What membership types are available?"),
      answer: t(
        "تتوفر ثلاث عضويات: الفضية (للأسرة الجديدة بدون أبناء)، الذهبية (للأسرة من 1-3 أبناء)، والبلاتينية (للأسرة من 4 أبناء فأكثر أو التي يكون أحد أفرادها من أصحاب الهمم).",
        "Three memberships are available: Silver (for new families with no children), Gold (for families with 1-3 children), and Platinum (for families with 4 or more children, or with a family member of determination).",
      ),
    },
    {
      question: t("هل يمكن للمقيمين الحصول على البطاقة؟", "Can residents get the card?"),
      answer: t(
        "نعم، نوفر بطاقة خاصة للمقيمين في دولة الإمارات تتيح لهم الاستفادة من خصومات وعروض حصرية.",
        "Yes, we offer a special card for residents of the UAE, allowing them to enjoy exclusive discounts and offers.",
      ),
    },
    {
      question: t("كم عدد الشركاء المعتمدين؟", "How many accredited partners are there?"),
      answer: t(
        "لدينا أكثر من 500 شريك معتمد في قطاعات متنوعة تشمل المطاعم، التسوق، الصحة، التعليم، السياحة، والسيارات.",
        "We have more than 500 accredited partners across various sectors, including restaurants, shopping, health, education, tourism, and automotive.",
      ),
    },
  ];

  return (
    <section id="faq" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="section-watermark left-0 top-6" aria-hidden="true">QUESTIONS</div>
      <div className="container mx-auto px-4">
        <div className="relative mb-12 text-center">
          <span className="section-kicker">
            {t("أسئلة شائعة", "Frequently Asked Questions")}
          </span>
          <h2 className="mt-4 text-3xl font-black text-foreground md:text-5xl">
            {t("كل ما تحتاج", "Everything you need")} <span className="text-gradient-navy">{t("معرفته", "to know")}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {t("إجابات على الأسئلة الأكثر شيوعاً حول بطاقة فزعة", "Answers to the most common questions about the Fazzaa card")}
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="divide-y divide-border border-y border-border">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-0 bg-transparent px-2 transition-colors md:px-5"
              >
                <AccordionTrigger className="py-5 text-right text-sm font-black text-foreground hover:text-primary hover:no-underline md:py-6 md:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

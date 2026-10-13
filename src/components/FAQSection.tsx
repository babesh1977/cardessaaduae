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
      question: t("ما هي بطاقة إسعاد؟", "What is the Esaad card?"),
      answer: t(
        "بطاقة إسعاد هي بطاقة خصومات وامتيازات تمنح حاملها عروضاً حصرية لدى مئات الشركاء المعتمدين في مختلف القطاعات داخل دولة الإمارات العربية المتحدة.",
        "The Esaad card is a discounts and privileges card that gives its holder exclusive offers from hundreds of accredited partners across various sectors within the United Arab Emirates.",
      ),
    },
    {
      question: t("من يحق له الحصول على بطاقة إسعاد؟", "Who is eligible for the Esaad card?"),
      answer: t(
        "تُمنح بطاقة إسعاد لفئات محددة: موظفو حكومة دبي، والمتقاعدون، وأصحاب الهمم، وكبار المواطنين، وحاملو الإقامة الذهبية. اختر الفئة التي تنطبق عليك عند التسجيل.",
        "The Esaad card is granted to specific categories: Dubai Government employees, retirees, people of determination, senior citizens, and golden visa holders. Choose the category that applies to you when registering.",
      ),
    },
    {
      question: t("كيف أحصل على البطاقة؟", "How do I get the card?"),
      answer: t(
        "من الصفحة الرئيسية اختر «طلب بطاقة جديدة» ثم حدّد فئتك من صفحة أنواع العضويات، أو اختر «تجديد البطاقة» إذا كانت لديك بطاقة سابقة، ثم أكمل نموذج الطلب. رسوم البطاقة الجديدة تختلف حسب الفئة وتبدأ من 29.99 درهم، ولحاملي البطاقات السابقة رسوم التجديد والاستبدال 4.99 درهم فقط، والتوصيل مجاني إلى عنوانك.",
        "From the home page choose “Request a new card” and pick your category, or choose “Renew my card” if you already have one, then complete the order form. New card fees vary by category, starting at AED 29.99; existing cardholders renew for only AED 4.99, with free delivery to your address.",
      ),
    },
    {
      question: t("كم تبلغ رسوم البطاقة؟", "How much does the card cost?"),
      answer: t(
        "رسوم إصدار البطاقة الجديدة تختلف حسب الفئة: أصحاب الهمم وكبار المواطنين 29.99 درهم، المتقاعدون 39.99 درهم، موظفو حكومة دبي 49.99 درهم، المواطنون الموظفون 54.99 درهم، المقيمون الموظفون 64.99 درهم، وحاملو الإقامة الذهبية 99.99 درهم. أما تجديد واستبدال البطاقة الحالية فبرسوم موحدة 4.99 درهم لأي فئة، والتوصيل مجاني بدون أي رسوم مخفية.",
        "New card fees vary by category: People of Determination and Senior Citizens AED 29.99, Retirees AED 39.99, Dubai Government Employees AED 49.99, Citizen Employees AED 54.99, Resident Employees AED 64.99, and Golden Visa Holders AED 99.99. Renewing an existing card costs a flat AED 4.99 for any category; delivery is free with no hidden charges.",
      ),
    },
    {
      question: t("ما هي أنواع العضويات المتاحة؟", "What membership types are available?"),
      answer: t(
        "تتوفر سبع فئات: بطاقة موظفي حكومة دبي، بطاقة المواطنين الموظفين، بطاقة المقيمين الموظفين، بطاقة المتقاعدين، بطاقة أصحاب الهمم، بطاقة كبار المواطنين، وبطاقة حاملي الإقامة الذهبية. لكل فئة صفحة تعرض مزاياها وشروطها وسعرها.",
        "Seven categories are available: Dubai Government Employees, Citizen Employees, Resident Employees, Retirees, People of Determination, Senior Citizens, and Golden Visa Holders. Each category has its own page with benefits, requirements and pricing.",
      ),
    },
    {
      question: t("هل يمكن للمقيمين الحصول على البطاقة؟", "Can residents get the card?"),
      answer: t(
        "نعم، يمكن للمقيمين الحصول عليها إذا كانوا من إحدى الفئات المستحقة، مثل حاملي الإقامة الذهبية أو موظفي حكومة دبي أو أصحاب الهمم.",
        "Yes, residents can get it if they belong to an eligible category, such as golden visa holders, Dubai Government employees, or people of determination.",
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
            {t("إجابات على الأسئلة الأكثر شيوعاً حول بطاقة إسعاد", "Answers to the most common questions about the Esaad card")}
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

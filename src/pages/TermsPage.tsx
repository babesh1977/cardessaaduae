import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useVisitorId } from "@/lib/visitor";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { useLanguage } from "@/i18n/LanguageProvider";

const TermsPage = () => {
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-black text-foreground mb-2 text-center">
            {t("الشروط والأحكام", "Terms & Conditions")}
          </h1>
          <p className="text-muted-foreground text-center mb-10">
            {t("آخر تحديث: أبريل 2026", "Last updated: April 2026")}
          </p>

          <div className="space-y-8 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("1. مقدمة", "1. Introduction")}</h2>
              <p>
                {t(
                  "مرحباً بكم في منصة إسعاد (\"المنصة\"). باستخدامك لهذه المنصة أو خدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. يُرجى قراءتها بعناية قبل استخدام خدماتنا.",
                  "Welcome to the ESAAD platform (\"the Platform\"). By using this Platform or our services, you agree to be bound by these Terms & Conditions. Please read them carefully before using our services."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("2. تعريفات", "2. Definitions")}</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>{t("\"إسعاد\" أو \"نحن\"", "\"ESAAD\" or \"we\"")}</strong>: {t("تشير إلى منصة إسعاد لبطاقات الخصومات والامتيازات.", "refers to the ESAAD platform for discounts and privileges cards.")}</li>
                <li><strong>{t("\"المستخدم\" أو \"أنت\"", "\"User\" or \"you\"")}</strong>: {t("أي شخص يستخدم المنصة أو يطلب خدماتنا.", "any person who uses the Platform or requests our services.")}</li>
                <li><strong>{t("\"الخدمات\"", "\"Services\"")}</strong>: {t("تشمل جميع الخدمات المقدمة عبر المنصة، بما في ذلك طلب بطاقات العضوية وتجديدها وتوصيلها.", "include all services provided through the Platform, including ordering, renewing, and delivering membership cards.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("3. شروط الأهلية", "3. Eligibility Requirements")}</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("يجب أن يكون عمرك 18 عاماً أو أكثر لاستخدام خدماتنا.", "You must be 18 years of age or older to use our services.")}</li>
                <li>{t("يجب أن تكون مقيماً في دولة الإمارات العربية المتحدة.", "You must be a resident of the United Arab Emirates.")}</li>
                <li>{t("يجب تقديم معلومات صحيحة ودقيقة عند التسجيل.", "You must provide accurate and correct information when registering.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("4. الخدمات والرسوم", "4. Services & Fees")}</h2>
              <p className="mb-2">
                {t(
                  "تقدم إسعاد بطاقات عضوية للخصومات والامتيازات بعدة فئات، تُحدد أهلية كل فئة وفق المستندات المقدمة. يُرجى ملاحظة:",
                  "ESAAD offers membership discount and privileges cards in several categories, with eligibility for each category determined by the documents submitted. Please note:"
                )}
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("رسوم إصدار البطاقة الجديدة تختلف حسب الفئة وتتراوح بين 29.99 و99.99 درهم، ورسوم تجديد أو استبدال البطاقة 4.99 درهم لأي فئة.", "New card issuance fees vary by category, ranging from AED 29.99 to AED 99.99; renewing or replacing a card is AED 4.99 for any category.")}</li>
                <li>{t("التوصيل عبر أرامكس", "Delivery via Aramex is")} <strong>{t("مجاني", "free")}</strong>.</li>
                <li>{t("جميع الرسوم المعروضة شاملة لضريبة القيمة المضافة ما لم يُذكر خلاف ذلك.", "All displayed fees are inclusive of VAT unless stated otherwise.")}</li>
                <li>{t("نحتفظ بحق تعديل رسوم التوصيل مع إشعار مسبق.", "We reserve the right to modify the delivery fee with prior notice.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("5. الخصوصية وحماية البيانات", "5. Privacy & Data Protection")}</h2>
              <p className="mb-2">
                {t(
                  "نلتزم بحماية خصوصية بياناتك الشخصية وفقاً لقوانين دولة الإمارات العربية المتحدة:",
                  "We are committed to protecting the privacy of your personal data in accordance with UAE law:"
                )}
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("نجمع البيانات الضرورية فقط لتقديم خدماتنا.", "We collect only the data necessary to provide our services.")}</li>
                <li>{t("لا نشارك بياناتك مع أطراف ثالثة إلا بموافقتك أو عند الضرورة القانونية.", "We do not share your data with third parties except with your consent or where legally required.")}</li>
                <li>{t("نستخدم تقنيات تشفير متقدمة لحماية معلوماتك المالية.", "We use advanced encryption technologies to protect your financial information.")}</li>
                <li>{t("يحق لك طلب حذف بياناتك في أي وقت.", "You have the right to request deletion of your data at any time.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("6. المسؤولية والضمانات", "6. Liability & Warranties")}</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("إسعاد منصة خصومات وامتيازات، وقيمة الخصومات والعروض تعتمد على الشريك التجاري وقد تتغير دون إشعار مسبق.", "ESAAD is a discounts and privileges platform; the value of discounts and offers depends on the commercial partner and may change without prior notice.")}</li>
                <li>{t("الأهلية النهائية لأي فئة عضوية تخضع لمراجعة المستندات المقدمة، وقد يُرفض الطلب إذا لم تُستوفَ الشروط.", "Final eligibility for any membership category is subject to review of the submitted documents, and the request may be rejected if the requirements are not met.")}</li>
                <li>{t("نبذل قصارى جهدنا لضمان دقة المعلومات المعروضة ولكن لا نتحمل مسؤولية أي أخطاء غير مقصودة.", "We make every effort to ensure the accuracy of the information displayed but are not liable for any unintentional errors.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("7. حقوق الملكية الفكرية", "7. Intellectual Property Rights")}</h2>
              <p>
                {t(
                  "جميع المحتويات والعلامات التجارية والشعارات المعروضة على المنصة هي ملكية حصرية لإسعاد أو للأطراف المرخصة. يُحظر نسخ أو إعادة إنتاج أي محتوى دون إذن كتابي مسبق.",
                  "All content, trademarks, and logos displayed on the Platform are the exclusive property of ESAAD or its licensors. Copying or reproducing any content without prior written permission is prohibited."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("8. إنهاء الخدمة", "8. Termination of Service")}</h2>
              <p>
                {t(
                  "نحتفظ بحق تعليق أو إنهاء حسابك في حالة مخالفة هذه الشروط والأحكام أو إساءة استخدام المنصة.",
                  "We reserve the right to suspend or terminate your account in the event of a breach of these Terms & Conditions or misuse of the Platform."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("9. القانون المعمول به", "9. Governing Law")}</h2>
              <p>
                {t(
                  "تخضع هذه الشروط والأحكام لقوانين دولة الإمارات العربية المتحدة. أي نزاع ينشأ عن استخدام المنصة يخضع للاختصاص القضائي لمحاكم دولة الإمارات.",
                  "These Terms & Conditions are governed by the laws of the United Arab Emirates. Any dispute arising from the use of the Platform shall be subject to the jurisdiction of the UAE courts."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("10. التواصل", "10. Contact Us")}</h2>
              <p>
                {t(
                  "لأي استفسارات حول هذه الشروط والأحكام، يمكنكم التواصل معنا عبر:",
                  "For any inquiries regarding these Terms & Conditions, you can reach us via:"
                )}
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-2">
                <li>{t("البريد الإلكتروني:", "Email:")} support@fazaa.ae</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsPage;

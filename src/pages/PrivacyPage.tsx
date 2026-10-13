import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useVisitorId } from "@/lib/visitor";
import { useVisitorPresence } from "@/hooks/useVisitorPresence";
import { useLanguage } from "@/i18n/LanguageProvider";

const PrivacyPage = () => {
  const visitorId = useVisitorId();
  useVisitorPresence(visitorId);
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-black text-foreground mb-2 text-center">
            {t("سياسة الخصوصية", "Privacy Policy")}
          </h1>
          <p className="text-muted-foreground text-center mb-10">
            {t("آخر تحديث: أبريل 2026", "Last updated: April 2026")}
          </p>

          <div className="space-y-8 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("1. مقدمة", "1. Introduction")}</h2>
              <p>
                {t(
                  "نحن في إسعاد نلتزم بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عند استخدام منصتنا وخدماتنا.",
                  "At Esaad, we are committed to protecting your privacy and personal data. This policy explains how we collect, use, and protect your information when you use our platform and services."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("2. البيانات التي نجمعها", "2. Data We Collect")}</h2>
              <p className="mb-2">{t("نجمع الأنواع التالية من البيانات:", "We collect the following types of data:")}</p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>{t("بيانات شخصية:", "Personal data:")}</strong> {t("الاسم الكامل، صورة الهوية الإماراتية (الوجه الأمامي والخلفي)، رقم الهاتف المحمول.", "full name, Emirates ID images (front and back), mobile phone number.")}</li>
                <li><strong>{t("بيانات العنوان:", "Address data:")}</strong> {t("الإمارة، المدينة، المنطقة، الشارع، المبنى، وملاحظات التوصيل.", "emirate, city, area, street, building, and delivery notes.")}</li>
                <li><strong>{t("بيانات الطلب:", "Request data:")}</strong> {t("نوع العضوية المطلوبة، ونوع الطلب (جديد أو تجديد)، وبيانات البطاقة السابقة إن وجدت.", "requested membership category, request type (new or renewal), and previous card details if any.")}</li>
                <li><strong>{t("بيانات الدفع:", "Payment data:")}</strong> {t("بيانات بطاقة الدفع التي تقدمها عند سداد الرسوم (رقم البطاقة، تاريخ الانتهاء، رمز التحقق).", "payment card details you provide when paying fees (card number, expiry date, verification code).")}</li>
                <li><strong>{t("بيانات تقنية:", "Technical data:")}</strong> {t("عنوان IP، نوع المتصفح، نظام التشغيل، وبيانات الاستخدام.", "IP address, browser type, operating system, and usage data.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("3. كيف نستخدم بياناتك", "3. How We Use Your Data")}</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("معالجة طلبات البطاقات المصرفية وتوصيلها.", "Processing and delivering banking card requests.")}</li>
                <li>{t("التواصل معك بشأن حالة طلبك.", "Communicating with you about the status of your request.")}</li>
                <li>{t("تحسين خدماتنا وتجربة المستخدم.", "Improving our services and user experience.")}</li>
                <li>{t("الامتثال للمتطلبات القانونية والتنظيمية في دولة الإمارات.", "Complying with legal and regulatory requirements in the UAE.")}</li>
                <li>{t("منع الاحتيال وحماية أمن المنصة.", "Preventing fraud and protecting the security of the Platform.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("4. مشاركة البيانات", "4. Data Sharing")}</h2>
              <p className="mb-2">{t("قد نشارك بياناتك مع:", "We may share your data with:")}</p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>{t("الشركاء التجاريون:", "Commercial partners:")}</strong> {t("لتفعيل الخصومات والامتيازات المقدمة للعضو.", "to activate the discounts and privileges offered to members.")}</li>
                <li><strong>{t("مزودو خدمات التوصيل:", "Delivery service providers:")}</strong> {t("لتوصيل البطاقات إلى عنوانك.", "to deliver cards to your address.")}</li>
                <li><strong>{t("الجهات التنظيمية:", "Regulatory authorities:")}</strong> {t("عند الضرورة القانونية أو بأمر قضائي.", "when legally required or under a court order.")}</li>
              </ul>
              <p className="mt-2">{t("لا نبيع بياناتك الشخصية لأي طرف ثالث لأغراض تسويقية.", "We do not sell your personal data to any third party for marketing purposes.")}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("5. حماية البيانات", "5. Data Protection")}</h2>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li>{t("نستخدم تشفير SSL/TLS لحماية البيانات أثناء النقل.", "We use SSL/TLS encryption to protect data in transit.")}</li>
                <li>{t("نخزن البيانات الحساسة بتشفير متقدم في خوادم آمنة.", "We store sensitive data with advanced encryption on secure servers.")}</li>
                <li>{t("نطبق إجراءات صارمة للتحكم في الوصول إلى البيانات.", "We apply strict access-control procedures for data.")}</li>
                <li>{t("نجري مراجعات أمنية دورية لأنظمتنا.", "We conduct regular security reviews of our systems.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("6. الاحتفاظ بالبيانات", "6. Data Retention")}</h2>
              <p>
                {t(
                  "نحتفظ ببياناتك الشخصية طالما كان ذلك ضرورياً لتقديم خدماتنا أو للامتثال للمتطلبات القانونية. عند انتهاء الحاجة، نحذف بياناتك بشكل آمن أو نجعلها مجهولة الهوية.",
                  "We retain your personal data for as long as necessary to provide our services or comply with legal requirements. Once no longer needed, your data is securely deleted or anonymized."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("7. حقوقك", "7. Your Rights")}</h2>
              <p className="mb-2">{t("لديك الحقوق التالية فيما يتعلق ببياناتك:", "You have the following rights regarding your data:")}</p>
              <ul className="list-disc list-inside space-y-2 mr-4">
                <li><strong>{t("حق الوصول:", "Right of access:")}</strong> {t("طلب نسخة من بياناتك الشخصية المخزنة لدينا.", "request a copy of the personal data we hold about you.")}</li>
                <li><strong>{t("حق التصحيح:", "Right of rectification:")}</strong> {t("طلب تعديل أي بيانات غير دقيقة.", "request correction of any inaccurate data.")}</li>
                <li><strong>{t("حق الحذف:", "Right of erasure:")}</strong> {t("طلب حذف بياناتك الشخصية.", "request deletion of your personal data.")}</li>
                <li><strong>{t("حق الاعتراض:", "Right to object:")}</strong> {t("الاعتراض على معالجة بياناتك لأغراض معينة.", "object to the processing of your data for certain purposes.")}</li>
                <li><strong>{t("حق النقل:", "Right to portability:")}</strong> {t("طلب نقل بياناتك إلى مزود خدمة آخر.", "request the transfer of your data to another service provider.")}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("8. ملفات تعريف الارتباط (Cookies)", "8. Cookies")}</h2>
              <p>
                {t(
                  "نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربتك على المنصة. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك، لكن تعطيلها قد يؤثر على بعض وظائف المنصة.",
                  "We use cookies and similar technologies to enhance your experience on the Platform. You can manage cookie settings through your browser, though disabling them may affect some Platform functionality."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("9. التعديلات على هذه السياسة", "9. Changes to This Policy")}</h2>
              <p>
                {t(
                  "نحتفظ بحق تعديل هذه السياسة في أي وقت. سنُعلمك بأي تغييرات جوهرية عبر المنصة أو البريد الإلكتروني. استمرارك في استخدام المنصة بعد التعديل يعني موافقتك على السياسة المحدثة.",
                  "We reserve the right to amend this policy at any time. We will notify you of any material changes via the Platform or email. Your continued use of the Platform after such changes constitutes acceptance of the updated policy."
                )}
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-foreground mb-3">{t("10. التواصل", "10. Contact Us")}</h2>
              <p>
                {t(
                  "لأي استفسارات حول سياسة الخصوصية أو لممارسة حقوقك، تواصل معنا عبر:",
                  "For any inquiries about this Privacy Policy or to exercise your rights, contact us via:"
                )}
              </p>
              <ul className="list-disc list-inside space-y-2 mr-4 mt-2">
                <li>{t("البريد الإلكتروني:", "Email:")} privacy@esaad.ae</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PrivacyPage;

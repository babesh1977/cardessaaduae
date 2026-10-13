import logo from "@/assets/esaad-logo-v4.png";
import { Link } from "@/lib/router";
import { Shield, Lock } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const Footer = () => {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t("الرئيسية", "Home"), href: "/" },
    { label: t("العضويات", "Memberships"), href: "/memberships" },
    { label: t("تجديد البطاقة", "Card renewal"), href: "/renewal" },
    { label: t("من نحن", "About"), href: "/about" },
    { label: t("الأسئلة الشائعة", "FAQ"), href: "/#faq" },
  ];

  return (
    <footer id="contact" className="relative overflow-hidden bg-navy pb-7 pt-14">
      <div className="hero-grid absolute inset-0 opacity-10" />
      <div className="container mx-auto px-4">
        <div className="relative flex flex-col items-center justify-between gap-8 border-b border-primary-foreground/10 pb-10 md:flex-row">
          <div className="grid max-w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <img src={logo} alt={t("إسعاد", "Esaad")} className="h-16 w-auto shrink-0 sm:h-20" />
            <div className="min-w-0">
               <span className="block text-xl font-black text-primary-foreground">{t("بطاقة إسعاد", "Esaad Card")}</span>
               <span className="text-xs text-primary-foreground/45">{t("أسلوب حياة للسعادة والإيجابية", "A lifestyle of happiness and positivity")}</span>
            </div>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-primary-foreground/50 hover:text-gold-light transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

        </div>

        {/* Trust & Compliance */}
        <div className="mt-6 py-4 border-b border-primary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-gold-light" />
              <span className="text-xs text-primary-foreground/50">{t("خدمة معتمدة في الإمارات", "An accredited service in the UAE")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-gold-light" />
              <span className="text-xs text-primary-foreground/50">{t("بيانات مشفّرة وآمنة", "Encrypted and secure data")}</span>
            </div>
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="mt-4 text-center">
          <p className="text-[0.65rem] text-primary-foreground/30 leading-relaxed max-w-2xl mx-auto mb-3">
            {t(
              "بطاقة إسعاد هي بطاقة خصومات وامتيازات وليست بطاقة مالية أو ائتمانية. الخصومات والعروض تعتمد على الشريك التجاري وقد تتغير دون إشعار مسبق. الخدمة متاحة للمقيمين في دولة الإمارات العربية المتحدة (18 سنة وأكثر). تطبّق الشروط والأحكام.",
              "The Esaad card is a discounts and privileges card and not a financial or credit card. Discounts and offers depend on the commercial partner and may change without prior notice. The service is available to residents of the United Arab Emirates (18 years and above). Terms and conditions apply.",
            )}
          </p>
          <div className="flex items-center justify-center gap-4 mb-3">
            <Link to="/about" className="text-xs text-primary-foreground/50 hover:text-gold-light transition-colors">
              {t("من نحن", "About")}
            </Link>
            <span className="text-primary-foreground/20">|</span>
            <Link to="/terms" className="text-xs text-primary-foreground/50 hover:text-gold-light transition-colors">
              {t("الشروط والأحكام", "Terms & Conditions")}
            </Link>
            <span className="text-primary-foreground/20">|</span>
            <Link to="/privacy" className="text-xs text-primary-foreground/50 hover:text-gold-light transition-colors">
              {t("سياسة الخصوصية", "Privacy Policy")}
            </Link>
          </div>
          <p className="text-xs text-primary-foreground/30">
            © {new Date().getFullYear()} {t("بطاقة إسعاد الإمارات. جميع الحقوق محفوظة.", "Esaad Emarat Cards. All rights reserved.")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

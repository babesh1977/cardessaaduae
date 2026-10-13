import { useState, useEffect } from "react";
import { Menu, X, ClipboardList } from "lucide-react";
import { Link, useLocation } from "@/lib/router";
import logo from "@/assets/fazzaa-logo-v4.png";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { startTransition, transitionOverlay } = usePageTransition();
  const { t } = useLanguage();
  const goToOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    startTransition("/order", {
      title: t("جاري تجهيز نموذج التسجيل", "Preparing your registration form"),
      subtitle: t("لحظات وننقلك لصفحة إدخال بياناتك الشخصية", "A moment while we take you to the personal details page"),
      icon: ClipboardList,
    });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = isHome
    ? [
        { label: t("الرئيسية", "Home"), href: "#hero" },
        { label: t("العضويات", "Memberships"), href: "#memberships" },
        { label: t("المميزات", "Features"), href: "#features" },
        { label: t("تواصل معنا", "Contact us"), href: "#contact" },
      ]
    : [];

  return (
    <>
    {transitionOverlay}
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/70 bg-background/92 shadow-card backdrop-blur-xl"
          : "border-b border-primary-foreground/10 bg-navy/35 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto grid h-18 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt={t("فزعة", "Fazzaa")} className="h-16 w-auto md:h-20" />
        </Link>

        <ul className="hidden items-center justify-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative py-2 text-sm font-bold transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100 ${
                  scrolled
                    ? "text-foreground/70 hover:text-primary"
                    : "text-primary-foreground/70 hover:text-primary-foreground"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle variant={scrolled ? "dark" : "light"} />
          <Link
          to="/order"
          onClick={goToOrder}
          className="inline-flex min-h-10 items-center rounded-lg bg-gradient-gold px-5 py-2 text-sm font-black text-accent-foreground shadow-gold transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          {t("سجّل الآن", "Register now")}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle variant={scrolled ? "dark" : "light"} />
          <button
          className={`flex h-10 w-10 items-center justify-center rounded-lg border md:hidden ${scrolled ? "border-border text-foreground" : "border-primary-foreground/20 text-primary-foreground"}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t("القائمة", "Menu")}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-b border-border bg-background px-4 pb-5 pt-2 shadow-card md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            to="/order"
            className="mt-3 inline-flex items-center px-5 py-2 rounded-lg bg-gradient-gold text-accent-foreground font-semibold text-sm"
            onClick={goToOrder}
          >
            {t("سجّل الآن", "Register now")}
          </Link>
        </div>
      )}
    </nav>
    </>
  );
};

export default Navbar;

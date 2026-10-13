import { useState, useEffect } from "react";
import { Menu, X, ClipboardList } from "lucide-react";
import { Link, useLocation } from "@/lib/router";
import logo from "@/assets/esaad-logo-v4.png";
import { usePageTransition } from "@/components/PageTransition";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";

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
    startTransition("/memberships", {
      title: t("جاري عرض أنواع العضويات", "Loading membership types"),
      subtitle: t("اختر فئة بطاقتك ثم أكمل بيانات الطلب", "Pick your card category, then complete your order"),
      icon: ClipboardList,
    });
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const navLinks = [
    { label: t("الرئيسية", "Home"), href: isHome ? "#hero" : "/" },
    { label: t("أنواع العضويات", "Memberships"), href: "/memberships" },
    { label: t("تجديد البطاقة", "Card renewal"), href: "/renewal" },
    { label: t("من نحن", "About"), href: "/about" },
    { label: t("الأسئلة الشائعة", "FAQ"), href: isHome ? "#faq" : "/#faq" },
    { label: t("تواصل معنا", "Contact us"), href: "#contact" },
  ];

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
      <div className="container mx-auto grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 md:h-20 md:gap-4 md:px-4">
        <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2 ps-2" onClick={() => setIsOpen(false)}>
          <img src={logo} alt={t("إسعاد", "Esaad")} className="h-10 w-auto max-w-[120px] object-contain md:h-20 md:max-w-none" />
        </Link>

        <ul className="hidden min-w-0 items-center justify-center gap-5 xl:flex">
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

        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <LanguageToggle variant={scrolled ? "dark" : "light"} />
          <Link
          to="/renewal"
          className={`inline-flex min-h-10 items-center rounded-lg border px-4 py-2 text-sm font-black transition-transform hover:-translate-y-0.5 ${
            scrolled
              ? "border-primary/40 text-primary"
              : "border-primary-foreground/30 text-primary-foreground"
          }`}
        >
          {t("تجديد البطاقة", "Renew card")}
          </Link>
          <Link
          to="/memberships"
          onClick={goToOrder}
          className="inline-flex min-h-10 items-center rounded-lg bg-gradient-gold px-5 py-2 text-sm font-black text-accent-foreground shadow-gold transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          {t("طلب بطاقة جديدة", "New card")}
          </Link>
        </div>

        <div className="col-start-3 flex shrink-0 items-center gap-2 xl:hidden">
          <LanguageToggle variant={scrolled ? "dark" : "light"} />
          <Button variant="ghost" size="icon"
          className={`h-11 w-11 rounded-lg border xl:hidden ${scrolled || isOpen ? "border-border text-foreground" : "border-primary-foreground/20 text-primary-foreground"}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t("القائمة", "Menu")}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-background md:top-20 md:h-[calc(100dvh-5rem)] xl:hidden">
          <div className="flex min-h-full flex-col px-5 pb-8 pt-4">
            <ul className="flex flex-col divide-y divide-border/60">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between py-4 text-base font-bold text-foreground transition-colors hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                    <span className="text-gold">←</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Link
                to="/memberships"
                className="flex min-h-12 items-center justify-center rounded-xl bg-gradient-gold px-5 py-3 text-base font-black text-accent-foreground shadow-gold"
                onClick={goToOrder}
              >
                {t("طلب بطاقة جديدة", "New card")}
              </Link>
              <Link
                to="/renewal"
                className="flex min-h-12 items-center justify-center rounded-xl border-2 border-primary/40 px-5 py-3 text-base font-black text-primary"
                onClick={() => setIsOpen(false)}
              >
                {t("تجديد البطاقة", "Renew card")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
    </>
  );
};

export default Navbar;

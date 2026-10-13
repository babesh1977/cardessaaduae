import { Globe } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";

const LanguageToggle = ({ variant = "light" }: { variant?: "light" | "dark" }) => {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
        variant === "dark"
          ? "border-border text-foreground hover:bg-accent"
          : "border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"
      }`}
    >
      <Globe size={16} />
      <span>{lang === "ar" ? "EN" : "ع"}</span>
    </button>
  );
};

export default LanguageToggle;

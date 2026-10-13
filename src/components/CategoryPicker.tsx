import { ArrowLeft, ArrowRight, Briefcase, Building2, Crown, HeartHandshake, Info, Landmark, Medal, Users } from "lucide-react";
import { Link } from "@/lib/router";
import { useLanguage } from "@/i18n/LanguageProvider";
import cardFAZAAGreen from "@/assets/fazaa-cards-hero.jpg";
import { CATEGORY_CARD_FEES, RENEWAL_FEE, formatFee, type RequestType } from "@/lib/pricing";

type Props = { request: RequestType };

const CategoryPicker = ({ request }: Props) => {
  const { t, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const feeFor = (value: string) =>
    formatFee(request === "renewal" ? RENEWAL_FEE : CATEGORY_CARD_FEES[value]);

  const slugByValue: Record<string, string> = {
    "gov-employees": "gold",
    "citizen-employees": "citizen-employees",
    "resident-employees": "resident-employees",
    retirees: "platinum",
    "people-of-determination": "silver",
    seniors: "seniors",
    "golden-visa": "golden-visa",
  };

  const categories = [
    { value: "gov-employees", icon: Briefcase, name: t("موظفو حكومة دبي", "Dubai Government Employees"), desc: t("للعاملين في الجهات الحكومية بإمارة دبي", "For Dubai government entity employees"), popular: true },
    { value: "citizen-employees", icon: Landmark, name: t("المواطنون الموظفون", "Citizen Employees"), desc: t("للموظفين المواطنين في القطاعين الحكومي والخاص", "For employed UAE citizens in the public and private sectors") },
    { value: "resident-employees", icon: Building2, name: t("المقيمون الموظفون", "Resident Employees"), desc: t("للموظفين المقيمين في الدولة بعقود عمل سارية", "For employed residents in the UAE with valid work contracts") },
    { value: "retirees", icon: Medal, name: t("المتقاعدون", "Retirees"), desc: t("للمتقاعدين العسكريين والمدنيين وأسرهم", "For military and civil retirees and families") },
    { value: "people-of-determination", icon: HeartHandshake, name: t("أصحاب الهمم", "People of Determination"), desc: t("مزايا إضافية لأصحاب الهمم وذويهم", "Extra benefits for People of Determination") },
    { value: "seniors", icon: Users, name: t("كبار المواطنين", "Senior Citizens"), desc: t("لكبار المواطنين والمستفيدين من المنافع الاجتماعية", "For seniors and social-benefit recipients") },
    { value: "golden-visa", icon: Crown, name: t("حاملو الإقامة الذهبية", "Golden Visa Holders"), desc: t("خصومات في الفنادق والمطاعم والترفيه", "Discounts on hotels, dining and leisure") },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <div
          key={c.value}
          className={`group relative flex flex-col overflow-hidden rounded-lg border bg-card transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-primary hover:shadow-card ${c.popular ? "border-primary/40" : "border-border"}`}
        >
          <Link
            to={`/order?type=${c.value}&request=${request}`}
            className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
          <div className="relative flex h-40 items-center justify-center bg-pearl p-4 sm:h-36">
            {c.popular && (
              <span className="absolute start-3 top-3 rounded-sm bg-gold px-2 py-1 text-[0.65rem] font-black text-accent-foreground">
                {t("الأكثر طلباً", "Most popular")}
              </span>
            )}
            <img src={cardFAZAAGreen} alt="" loading="lazy" className="h-24 w-auto max-w-full object-contain transition-transform duration-500 motion-safe:group-hover:scale-105" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <c.icon size={20} />
              </span>
              <h3 className="min-w-0 text-base font-black leading-7 text-foreground">{c.name}</h3>
            </div>
            <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{c.desc}</p>
            <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 border-t border-border pt-4">
              <span className="text-sm font-black text-primary">
                {feeFor(c.value)} {t("درهم", "AED")}
              </span>
              <span className="inline-flex items-center justify-end gap-1.5 text-xs font-black text-primary">
                {request === "renewal" ? t("جدّد هذه البطاقة", "Renew this card") : t("اختر هذه البطاقة", "Choose this card")}
                <Arrow size={16} className="shrink-0" />
              </span>
            </div>
          </div>
          </Link>
          <Link
            to={`/cards/${slugByValue[c.value] ?? c.value}`}
            className="flex items-center justify-center gap-1.5 border-t border-border bg-muted/40 px-5 py-3.5 text-xs font-black text-primary transition-colors hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-2.5"
          >
            <Info size={14} className="shrink-0" />
            {t("تفاصيل العضوية", "Membership details")}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default CategoryPicker;

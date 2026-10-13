import cardPlatinum from "@/assets/card-platinum.png";
import cardGold from "@/assets/card-gold.png";
import cardSilver from "@/assets/card-silver.png";

export type Bilingual = { ar: string; en: string };

export type MembershipTier = {
  slug: string;
  name: Bilingual;
  shortName: Bilingual;
  image: string;
  tagline: Bilingual;
  eligibility: Bilingual;
  price: Bilingual;
  themeClass: string;
  popular?: boolean;
  benefits: Bilingual[];
  details: { label: Bilingual; value: Bilingual }[];
};

export const membershipTiers: MembershipTier[] = [
  {
    slug: "platinum",
    name: { ar: "العضوية البلاتينية", en: "Platinum Membership" },
    shortName: { ar: "البلاتينية", en: "Platinum" },
    image: cardPlatinum,
    tagline: { ar: "أوسع مزايا وعروض حصرية", en: "The widest benefits and exclusive offers" },
    eligibility: {
      ar: "للأسر التي تضمّ 4 أبناء فأكثر أو أحد أفرادها من أصحاب الهمم",
      en: "For families with 4 or more children, or with a member of determination",
    },
    price: { ar: "مجانية", en: "Free" },
    themeClass: "membership-theme-platinum",
    benefits: [
      { ar: "أعلى نسبة خصوماتٍ في أكثر من 30,000 منفذٍ تجاري.", en: "The highest discount rates at over 30,000 retail outlets." },
      { ar: "امتيازاتٌ شاملة على جميع التذاكر الترفيهية.", en: "Comprehensive privileges on all entertainment tickets." },
      { ar: "مزايا إضافية مُصمَّمة للأسر الكبيرة.", en: "Extra benefits designed for large families." },
      { ar: "عروضٌ حصرية في الفنادق ووجهات السفر الراقية.", en: "Exclusive offers on premium hotels and travel destinations." },
      { ar: "أولوية في برامج إيجار السيارات طوال العام.", en: "Priority access to car rental programs all year round." },
      { ar: "دعم مخصّص وأولوية في الخدمة.", en: "Dedicated support and priority service." },
    ],
    details: [
      { label: { ar: "قيمة العضوية", en: "Membership fee" }, value: { ar: "مجانية", en: "Free" } },
      { label: { ar: "رسوم التوصيل", en: "Delivery fee" }, value: { ar: "5 درهم عبر أرامكس", en: "5 AED via Aramex" } },
      { label: { ar: "خصم التذاكر الترفيهية", en: "Entertainment ticket discount" }, value: { ar: "شامل", en: "Comprehensive" } },
      { label: { ar: "إيجار السيارات", en: "Car rental" }, value: { ar: "أولوية", en: "Priority" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
  },
  {
    slug: "gold",
    name: { ar: "العضوية الذهبية", en: "Gold Membership" },
    shortName: { ar: "الذهبية", en: "Gold" },
    image: cardGold,
    tagline: { ar: "عروض وخصومات مميزة", en: "Distinguished offers and discounts" },
    eligibility: {
      ar: "للأسر التي لديها من طفلٍ واحد إلى ثلاثة أطفال",
      en: "For families with one to three children",
    },
    price: { ar: "مجانية", en: "Free" },
    themeClass: "membership-theme-gold",
    popular: true,
    benefits: [
      { ar: "خصوماتٌ في أكثر من 30,000 منفذٍ تجاري معتمَد.", en: "Discounts at over 30,000 approved retail outlets." },
      { ar: "خصوماتٌ تصل إلى 70% على التذاكر المختارة.", en: "Discounts of up to 70% on selected tickets." },
      { ar: "امتيازاتٌ موسّعة في برامج إيجار السيارات.", en: "Expanded privileges on car rental programs." },
      { ar: "عروضٌ مميّزة على الفنادق والمعالم السياحية.", en: "Special offers on hotels and tourist attractions." },
      { ar: "بطاقة رقمية فورية بعد الموافقة.", en: "Instant digital card upon approval." },
    ],
    details: [
      { label: { ar: "قيمة العضوية", en: "Membership fee" }, value: { ar: "مجانية", en: "Free" } },
      { label: { ar: "رسوم التوصيل", en: "Delivery fee" }, value: { ar: "5 درهم عبر أرامكس", en: "5 AED via Aramex" } },
      { label: { ar: "خصم التذاكر الترفيهية", en: "Entertainment ticket discount" }, value: { ar: "حتى 70%", en: "Up to 70%" } },
      { label: { ar: "إيجار السيارات", en: "Car rental" }, value: { ar: "موسّعة", en: "Expanded" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
  },
  {
    slug: "silver",
    name: { ar: "العضوية الفضية", en: "Silver Membership" },
    shortName: { ar: "الفضية", en: "Silver" },
    image: cardSilver,
    tagline: { ar: "خصومات وخدمات أساسية", en: "Essential discounts and services" },
    eligibility: {
      ar: "للأسر الجديدة وحديثي الزواج من دون أبناء",
      en: "For new and newly married families without children",
    },
    price: { ar: "مجانية", en: "Free" },
    themeClass: "membership-theme-silver",
    benefits: [
      { ar: "خصوماتٌ حصرية في أكثر من 30,000 منفذٍ تجاري.", en: "Exclusive discounts at over 30,000 retail outlets." },
      { ar: "خصوماتٌ تصل إلى 60% على التذاكر الترفيهية المختارة.", en: "Discounts of up to 60% on selected entertainment tickets." },
      { ar: "المشاركة في برامج إيجار السيارات طوال العام.", en: "Participation in car rental programs all year round." },
      { ar: "خصوماتٌ إضافية على الفنادق ووجهات السفر.", en: "Extra discounts on hotels and travel destinations." },
      { ar: "بطاقة رقمية فورية بعد الموافقة.", en: "Instant digital card upon approval." },
    ],
    details: [
      { label: { ar: "قيمة العضوية", en: "Membership fee" }, value: { ar: "مجانية", en: "Free" } },
      { label: { ar: "رسوم التوصيل", en: "Delivery fee" }, value: { ar: "5 درهم عبر أرامكس", en: "5 AED via Aramex" } },
      { label: { ar: "خصم التذاكر الترفيهية", en: "Entertainment ticket discount" }, value: { ar: "حتى 60%", en: "Up to 60%" } },
      { label: { ar: "إيجار السيارات", en: "Car rental" }, value: { ar: "متاحة", en: "Available" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
  },
  {
    slug: "family",
    name: { ar: "بطاقة الأسرة", en: "Family Card" },
    shortName: { ar: "بطاقة الأسرة", en: "Family Card" },
    image: cardPlatinum,
    tagline: { ar: "مزايا شاملة لجميع أفراد الأسرة", en: "Comprehensive benefits for the whole family" },
    eligibility: { ar: "لجميع أفراد الأسرة الإماراتية", en: "For all members of the Emirati family" },
    price: { ar: "مجانية", en: "Free" },
    themeClass: "membership-theme-platinum",
    benefits: [
      { ar: "مزايا شاملة تغطّي جميع أفراد الأسرة.", en: "Comprehensive benefits covering every family member." },
      { ar: "خصوماتٌ عائلية في أكثر من 30,000 منفذٍ تجاري.", en: "Family discounts at over 30,000 retail outlets." },
      { ar: "باقاتٌ ترفيهية وتعليمية للأبناء.", en: "Entertainment and educational packages for children." },
      { ar: "عروضٌ خاصة على السفر والفنادق للعائلات.", en: "Special travel and hotel offers for families." },
      { ar: "دعم مخصّص للأسرة وأولوية الخدمة.", en: "Dedicated family support and priority service." },
    ],
    details: [
      { label: { ar: "قيمة العضوية", en: "Membership fee" }, value: { ar: "مجانية", en: "Free" } },
      { label: { ar: "رسوم التوصيل", en: "Delivery fee" }, value: { ar: "5 درهم عبر أرامكس", en: "5 AED via Aramex" } },
      { label: { ar: "التغطية", en: "Coverage" }, value: { ar: "جميع أفراد الأسرة", en: "All family members" } },
      { label: { ar: "باقات الأبناء", en: "Children's packages" }, value: { ar: "ترفيهية وتعليمية", en: "Entertainment & educational" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
  },
];

export const getTierBySlug = (slug: string) =>
  membershipTiers.find((tier) => tier.slug === slug);

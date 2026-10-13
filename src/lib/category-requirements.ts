// Category- and request-specific content for the order page.
export type Bi = { ar: string; en: string };
export type EligibilityField = { key: string; label: Bi; placeholder: Bi; ltr?: boolean };
export type CategoryRequirement = {
  eligibility: Bi;
  fields: EligibilityField[];
  documents: Bi[];
  perk: Bi;
};

export const CATEGORY_REQUIREMENTS: Record<string, CategoryRequirement> = {
  "gov-employees": {
    eligibility: { ar: "موظف على رأس عمله في إحدى جهات حكومة دبي", en: "Active employee of a Dubai Government entity" },
    fields: [
      { key: "employer", label: { ar: "الجهة الحكومية", en: "Government entity" }, placeholder: { ar: "مثال: هيئة الطرق والمواصلات", en: "e.g. RTA" } },
      { key: "employeeId", label: { ar: "الرقم الوظيفي", en: "Employee number" }, placeholder: { ar: "الرقم الوظيفي", en: "Employee number" }, ltr: true },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "بطاقة العمل أو شهادة راتب", en: "Work ID or salary certificate" }],
    perk: { ar: "عروض حصرية لموظفي الحكومة في التعليم والصحة", en: "Exclusive government-staff offers in education & health" },
  },
  "citizen-employees": {
    eligibility: { ar: "مواطن إماراتي موظف في القطاع العام أو الخاص", en: "UAE national employed in the public or private sector" },
    fields: [
      { key: "employer", label: { ar: "جهة العمل", en: "Employer" }, placeholder: { ar: "اسم جهة العمل", en: "Employer name" } },
      { key: "jobTitle", label: { ar: "المسمى الوظيفي", en: "Job title" }, placeholder: { ar: "المسمى الوظيفي", en: "Job title" } },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "خلاصة القيد", en: "Family book" }],
    perk: { ar: "خصومات عائلية تشمل أفراد الأسرة", en: "Family discounts covering household members" },
  },
  "resident-employees": {
    eligibility: { ar: "مقيم بإقامة عمل سارية في الدولة", en: "Resident with a valid UAE work residency" },
    fields: [
      { key: "employer", label: { ar: "جهة العمل", en: "Employer" }, placeholder: { ar: "اسم جهة العمل", en: "Employer name" } },
      { key: "residencyExpiry", label: { ar: "تاريخ انتهاء الإقامة", en: "Residency expiry" }, placeholder: { ar: "MM/YY", en: "MM/YY" }, ltr: true },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "تأشيرة إقامة سارية", en: "Valid residence visa" }],
    perk: { ar: "عروض على السكن والمواصلات والتسوق اليومي", en: "Offers on housing, transport and daily shopping" },
  },
  retirees: {
    eligibility: { ar: "متقاعد من جهة حكومية أو خاصة في الدولة", en: "Retired from a UAE government or private entity" },
    fields: [
      { key: "pensionNumber", label: { ar: "رقم ملف التقاعد", en: "Pension file number" }, placeholder: { ar: "رقم الملف", en: "File number" }, ltr: true },
      { key: "formerEmployer", label: { ar: "جهة العمل السابقة", en: "Former employer" }, placeholder: { ar: "آخر جهة عمل", en: "Last employer" } },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "بطاقة أو شهادة التقاعد", en: "Retirement card or certificate" }],
    perk: { ar: "خصومات صحية وسياحية مخصصة للمتقاعدين", en: "Health & travel discounts for retirees" },
  },
  "people-of-determination": {
    eligibility: { ar: "حامل بطاقة أصحاب الهمم السارية", en: "Holder of a valid People of Determination card" },
    fields: [
      { key: "podCard", label: { ar: "رقم بطاقة أصحاب الهمم", en: "PoD card number" }, placeholder: { ar: "رقم البطاقة", en: "Card number" }, ltr: true },
      { key: "companion", label: { ar: "اسم المرافق (اختياري)", en: "Companion name (optional)" }, placeholder: { ar: "اسم المرافق", en: "Companion name" } },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "بطاقة أصحاب الهمم", en: "People of Determination card" }],
    perk: { ar: "مزايا تشمل المرافق وأولوية في الخدمة", en: "Benefits include a companion and service priority" },
  },
  seniors: {
    eligibility: { ar: "مواطن بعمر 60 عاماً فأكثر", en: "UAE national aged 60 or above" },
    fields: [
      { key: "birthYear", label: { ar: "سنة الميلاد", en: "Birth year" }, placeholder: { ar: "مثال: 1960", en: "e.g. 1960" }, ltr: true },
      { key: "relative", label: { ar: "رقم قريب للتواصل (اختياري)", en: "Relative's phone (optional)" }, placeholder: { ar: "05XXXXXXXX", en: "05XXXXXXXX" }, ltr: true },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "خلاصة القيد", en: "Family book" }],
    perk: { ar: "خصومات علاجية ومرافق ترفيهية لكبار المواطنين", en: "Medical and leisure discounts for seniors" },
  },
  "golden-visa": {
    eligibility: { ar: "حامل إقامة ذهبية سارية (10 أو 5 سنوات)", en: "Holder of a valid Golden Visa (10 or 5 years)" },
    fields: [
      { key: "visaNumber", label: { ar: "رقم ملف الإقامة الذهبية", en: "Golden Visa file number" }, placeholder: { ar: "رقم الملف", en: "File number" }, ltr: true },
      { key: "visaCategory", label: { ar: "فئة الإقامة", en: "Visa category" }, placeholder: { ar: "مستثمر / موهبة / عالم...", en: "Investor / Talent / Scientist..." } },
    ],
    documents: [{ ar: "الهوية الإماراتية", en: "Emirates ID" }, { ar: "تأشيرة الإقامة الذهبية", en: "Golden Visa" }],
    perk: { ar: "عروض فاخرة في الفنادق والمطاعم والسفر", en: "Premium hotel, dining and travel offers" },
  },
};

export const getCategoryRequirement = (cardType: string) => CATEGORY_REQUIREMENTS[cardType];

/** Serialises filled eligibility fields as Arabic "label: value" lines for the admin. */
export const formatEligibility = (cardType: string, values: Record<string, string>) => {
  const req = CATEGORY_REQUIREMENTS[cardType];
  if (!req) return null;
  const lines = req.fields.filter((f) => values[f.key]?.trim()).map((f) => `${f.label.ar}: ${values[f.key].trim()}`);
  return lines.length ? lines.join(" | ") : null;
};

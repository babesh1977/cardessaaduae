import cardEsaadGreen from "@/assets/card-esaad-green.png";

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
  documents: Bilingual[];
  details: { label: Bilingual; value: Bilingual }[];
  faqs: { q: Bilingual; a: Bilingual }[];
};

const sharedFaqs: { q: Bilingual; a: Bilingual }[] = [
  {
    q: { ar: "كم تستغرق مدة توصيل البطاقة؟", en: "How long does card delivery take?" },
    a: {
      ar: "بعد اعتماد طلبك وإتمام الدفع، تصلك البطاقة إلى عنوانك المسجّل خلال 3 إلى 5 أيام عمل داخل دولة الإمارات، مع توصيل مجاني. كما تحصل على بطاقة رقمية فورية عبر تطبيق إسعاد فور قبول الطلب.",
      en: "Once your request is approved and payment is completed, the card arrives at your registered address within 3–5 business days across the UAE, with free delivery. You also get an instant digital card via the Esaad app as soon as the request is accepted.",
    },
  },
  {
    q: { ar: "كيف أجدّد بطاقتي بعد انتهائها؟", en: "How do I renew my card after it expires?" },
    a: {
      ar: `التجديد سنوي ورسومه 4.99 درهم فقط. اختر "تجديد البطاقة" من صفحة العضويات، وأدخل رقم بطاقتك الحالية وتاريخ انتهائها، وستصلك البطاقة الجديدة إلى عنوانك مع بقاء بطاقتك الرقمية فعّالة طوال فترة التجديد.`,
      en: `Renewal is annual and costs only AED 4.99. Choose "Renew card" from the memberships page, enter your current card number and expiry date, and the new card will be delivered to your address while your digital card stays active throughout the renewal.`,
    },
  },
  {
    q: { ar: "هل يمكنني استخدام البطاقة خارج دولة الإمارات؟", en: "Can I use the card outside the UAE?" },
    a: {
      ar: "نعم، مزايا إسعاد تمتد لدى شركاء البرنامج حول العالم. أبرز بطاقتك أو تطبيق إسعاد لدى أي شريك معتمد داخل الدولة أو خارجها للحصول على الخصم.",
      en: "Yes, Esaad benefits extend to program partners worldwide. Show your card or the Esaad app at any approved partner inside or outside the UAE to get your discount.",
    },
  },
  {
    q: { ar: "ماذا أفعل إذا فقدت بطاقتي؟", en: "What should I do if I lose my card?" },
    a: {
      ar: "قدّم طلب إصدار بدل فاقد من خلال حسابك في تطبيق إسعاد أو عبر التواصل مع فريق الدعم، وستبقى بطاقتك الرقمية فعّالة حتى استلام البديل.",
      en: "Submit a replacement request through your Esaad app account or by contacting the support team, and your digital card will remain active until you receive the replacement.",
    },
  },
];

export const membershipTiers: MembershipTier[] = [
  {
    slug: "gold",
    name: { ar: "بطاقة إسعاد لموظفي حكومة دبي", en: "Esaad Card for Dubai Government Employees" },
    shortName: { ar: "موظفي حكومة دبي", en: "Government Employees" },
    image: cardEsaadGreen,
    tagline: { ar: "خصومات حصرية لموظفي حكومة دبي", en: "Exclusive discounts for Dubai government employees" },
    eligibility: {
      ar: "لجميع موظفي الجهات والدوائر الحكومية في إمارة دبي",
      en: "For all employees of government entities and departments in the Emirate of Dubai",
    },
    price: { ar: "49.99 درهم", en: "AED 49.99" },
    themeClass: "membership-theme-gold",
    popular: true,
    benefits: [
      { ar: "خصومات تصل إلى 70% في آلاف المتاجر والمطاعم داخل الإمارات وخارجها.", en: "Discounts of up to 70% at thousands of stores and restaurants in the UAE and abroad." },
      { ar: "عروض حصرية على الفنادق والمنتجعات ووجهات السفر.", en: "Exclusive offers on hotels, resorts, and travel destinations." },
      { ar: "خصومات على التذاكر الترفيهية والمعالم السياحية.", en: "Discounts on entertainment tickets and tourist attractions." },
      { ar: "مزايا في قطاعات الصحة والتعليم والعقارات.", en: "Benefits across health, education, and real estate sectors." },
      { ar: "عروض على إيجار السيارات وخدمات النقل.", en: "Offers on car rentals and transport services." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "بطاقة عمل أو خطاب توظيف من الجهة الحكومية في دبي", en: "Employee card or employment letter from a Dubai government entity" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "49.99 درهم (التجديد 4.99 درهم)", en: "AED 49.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "موظفو حكومة دبي", en: "Dubai government employees" } },
      { label: { ar: "نسبة الخصومات", en: "Discount rates" }, value: { ar: "حتى 70%", en: "Up to 70%" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق لجميع موظفي الجهات والدوائر الحكومية في إمارة دبي التقدم بطلب هذه البطاقة. يكفي إرفاق بطاقة العمل أو خطاب توظيف من جهتك الحكومية مع الهوية الإماراتية، وتبلغ رسوم الإصدار 49.99 درهم.",
          en: "All employees of government entities and departments in the Emirate of Dubai can apply for this card. Simply attach your employee card or an employment letter from your government entity along with your Emirates ID. The issuance fee is AED 49.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "platinum",
    name: { ar: "بطاقة إسعاد للمتقاعدين", en: "Esaad Card for Retirees" },
    shortName: { ar: "المتقاعدين", en: "Retirees" },
    image: cardEsaadGreen,
    tagline: { ar: "تقديراً لسنوات العطاء", en: "In appreciation of years of service" },
    eligibility: {
      ar: "للمتقاعدين من موظفي حكومة دبي والقطاعات المشمولة بالبرنامج",
      en: "For retirees from Dubai government and sectors covered by the program",
    },
    price: { ar: "39.99 درهم", en: "AED 39.99" },
    themeClass: "membership-theme-platinum",
    benefits: [
      { ar: "خصومات واسعة في آلاف المتاجر والمطاعم.", en: "Wide discounts at thousands of stores and restaurants." },
      { ar: "عروض مميزة على الفنادق ووجهات السفر.", en: "Special offers on hotels and travel destinations." },
      { ar: "خصومات على الخدمات الصحية والعيادات.", en: "Discounts on health services and clinics." },
      { ar: "مزايا على التذاكر الترفيهية والفعاليات.", en: "Benefits on entertainment tickets and events." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "خطاب التقاعد أو بطاقة المتقاعد من جهة العمل السابقة", en: "Retirement letter or retiree card from the former employer" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "39.99 درهم (التجديد 4.99 درهم)", en: "AED 39.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "المتقاعدون", en: "Retirees" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق للمتقاعدين من موظفي حكومة دبي والقطاعات المشمولة بالبرنامج التقدم بطلب هذه البطاقة. يُرفق خطاب التقاعد أو بطاقة المتقاعد من جهة العمل السابقة مع الهوية الإماراتية، ورسوم الإصدار 39.99 درهم.",
          en: "Retirees from Dubai government and sectors covered by the program can apply for this card. Attach your retirement letter or retiree card from your former employer along with your Emirates ID. The issuance fee is AED 39.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "silver",
    name: { ar: "بطاقة إسعاد لأصحاب الهمم", en: "Esaad Card for People of Determination" },
    shortName: { ar: "أصحاب الهمم", en: "People of Determination" },
    image: cardEsaadGreen,
    tagline: { ar: "مزايا مخصّصة لأصحاب الهمم", en: "Dedicated benefits for people of determination" },
    eligibility: {
      ar: "لأصحاب الهمم من مواطني دولة الإمارات والمقيمين فيها",
      en: "For people of determination among UAE citizens and residents",
    },
    price: { ar: "29.99 درهم", en: "AED 29.99" },
    themeClass: "membership-theme-silver",
    benefits: [
      { ar: "خصومات شاملة في المتاجر والمطاعم والخدمات.", en: "Comprehensive discounts at stores, restaurants, and services." },
      { ar: "عروض على المراكز العلاجية والتأهيلية.", en: "Offers on treatment and rehabilitation centers." },
      { ar: "خصومات على الأجهزة والمعدات المساعدة.", en: "Discounts on assistive devices and equipment." },
      { ar: "مزايا على التذاكر الترفيهية والفعاليات العائلية.", en: "Benefits on entertainment tickets and family events." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "بطاقة أصحاب الهمم أو تقرير طبي معتمد", en: "People of Determination card or an approved medical report" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "29.99 درهم (التجديد 4.99 درهم)", en: "AED 29.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "أصحاب الهمم", en: "People of determination" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق لأصحاب الهمم من مواطني دولة الإمارات والمقيمين فيها التقدم بطلب هذه البطاقة. يُرفق بطاقة أصحاب الهمم أو تقرير طبي معتمد مع الهوية الإماراتية، ورسوم الإصدار 29.99 درهم.",
          en: "People of determination among UAE citizens and residents can apply for this card. Attach your People of Determination card or an approved medical report along with your Emirates ID. The issuance fee is AED 29.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "seniors",
    name: { ar: "بطاقة إسعاد لكبار المواطنين", en: "Esaad Card for Senior Citizens" },
    shortName: { ar: "كبار المواطنين", en: "Senior Citizens" },
    image: cardEsaadGreen,
    tagline: { ar: "تكريماً لكبار المواطنين", en: "Honoring our senior citizens" },
    eligibility: {
      ar: "لكبار المواطنين من مواطني دولة الإمارات ممن تجاوزوا 60 عاماً",
      en: "For UAE senior citizens aged 60 and above",
    },
    price: { ar: "29.99 درهم", en: "AED 29.99" },
    themeClass: "membership-theme-platinum",
    benefits: [
      { ar: "خصومات واسعة في المتاجر والمطاعم والصيدليات.", en: "Wide discounts at stores, restaurants, and pharmacies." },
      { ar: "عروض على الخدمات الصحية والمستشفيات.", en: "Offers on health services and hospitals." },
      { ar: "خصومات على الفنادق ووجهات السفر.", en: "Discounts on hotels and travel destinations." },
      { ar: "مزايا على الفعاليات والأنشطة المجتمعية.", en: "Benefits on community events and activities." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول تثبت تجاوز العمر 60 عاماً", en: "Valid Emirates ID proving age 60 or above" },
      { ar: "خلاصة القيد (للمواطنين)", en: "Family book (for citizens)" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "29.99 درهم (التجديد 4.99 درهم)", en: "AED 29.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "كبار المواطنين", en: "Senior citizens" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق لكبار المواطنين من مواطني دولة الإمارات ممن تجاوزوا 60 عاماً التقدم بطلب هذه البطاقة. تُثبت الهوية الإماراتية العمر المطلوب، ويُرفق معها خلاصة القيد، ورسوم الإصدار 29.99 درهم.",
          en: "UAE senior citizens aged 60 and above can apply for this card. Your Emirates ID proves the required age, and the family book is attached with it. The issuance fee is AED 29.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "golden-visa",
    name: { ar: "بطاقة إسعاد لحاملي الإقامة الذهبية", en: "Esaad Card for Golden Visa Holders" },
    shortName: { ar: "الإقامة الذهبية", en: "Golden Visa" },
    image: cardEsaadGreen,
    tagline: { ar: "مزايا حصرية لحاملي الإقامة الذهبية", en: "Exclusive benefits for golden visa holders" },
    eligibility: {
      ar: "لحاملي الإقامة الذهبية في دولة الإمارات العربية المتحدة",
      en: "For holders of the UAE Golden Visa",
    },
    price: { ar: "99.99 درهم", en: "AED 99.99" },
    themeClass: "membership-theme-gold",
    benefits: [
      { ar: "خصومات حصرية في آلاف المتاجر والمطاعم.", en: "Exclusive discounts at thousands of stores and restaurants." },
      { ar: "عروض مميزة على الفنادق والمنتجعات.", en: "Special offers on hotels and resorts." },
      { ar: "خصومات على الخدمات الصحية والتعليمية.", en: "Discounts on health and education services." },
      { ar: "مزايا على التذاكر الترفيهية والمعالم السياحية.", en: "Benefits on entertainment tickets and tourist attractions." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "إثبات الإقامة الذهبية سارية المفعول", en: "Proof of a valid Golden Visa residency" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "99.99 درهم (التجديد 4.99 درهم)", en: "AED 99.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "حاملو الإقامة الذهبية", en: "Golden visa holders" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق لحاملي الإقامة الذهبية في دولة الإمارات التقدم بطلب هذه البطاقة. يُرفق إثبات الإقامة الذهبية سارية المفعول مع الهوية الإماراتية، ورسوم الإصدار 99.99 درهم.",
          en: "Holders of the UAE Golden Visa can apply for this card. Attach proof of your valid Golden Visa residency along with your Emirates ID. The issuance fee is AED 99.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "citizen-employees",
    name: { ar: "بطاقة إسعاد للمواطنين الموظفين", en: "Esaad Card for Citizen Employees" },
    shortName: { ar: "المواطنون الموظفون", en: "Citizen Employees" },
    image: cardEsaadGreen,
    tagline: { ar: "مزايا للموظفين المواطنين في كل القطاعات", en: "Benefits for employed citizens across all sectors" },
    eligibility: {
      ar: "للموظفين المواطنين في القطاعين الحكومي والخاص داخل الدولة",
      en: "For employed UAE citizens in the public and private sectors",
    },
    price: { ar: "54.99 درهم", en: "AED 54.99" },
    themeClass: "membership-theme-gold",
    benefits: [
      { ar: "خصومات تصل إلى 70% في آلاف المتاجر والمطاعم داخل الإمارات وخارجها.", en: "Discounts of up to 70% at thousands of stores and restaurants in the UAE and abroad." },
      { ar: "عروض حصرية على الفنادق والمنتجعات ووجهات السفر.", en: "Exclusive offers on hotels, resorts, and travel destinations." },
      { ar: "خصومات على الخدمات الصحية والتعليمية.", en: "Discounts on health and education services." },
      { ar: "مزايا على التذاكر الترفيهية والفعاليات العائلية.", en: "Benefits on entertainment tickets and family events." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "خطاب توظيف أو بطاقة عمل سارية من جهة العمل", en: "Employment letter or valid employee card from the employer" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "54.99 درهم (التجديد 4.99 درهم)", en: "AED 54.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "المواطنون الموظفون", en: "Citizen employees" } },
      { label: { ar: "نسبة الخصومات", en: "Discount rates" }, value: { ar: "حتى 70%", en: "Up to 70%" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق للموظفين المواطنين في القطاعين الحكومي والخاص داخل الدولة التقدم بطلب هذه البطاقة. يُرفق خطاب توظيف أو بطاقة عمل سارية من جهة العمل مع الهوية الإماراتية، ورسوم الإصدار 54.99 درهم.",
          en: "Employed UAE citizens in the public and private sectors can apply for this card. Attach an employment letter or a valid employee card from your employer along with your Emirates ID. The issuance fee is AED 54.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
  {
    slug: "resident-employees",
    name: { ar: "بطاقة إسعاد للمقيمين الموظفين", en: "Esaad Card for Resident Employees" },
    shortName: { ar: "المقيمون الموظفون", en: "Resident Employees" },
    image: cardEsaadGreen,
    tagline: { ar: "خصومات للموظفين المقيمين في الدولة", en: "Discounts for employed residents in the UAE" },
    eligibility: {
      ar: "للموظفين المقيمين في دولة الإمارات بعقود عمل سارية",
      en: "For employed residents in the UAE with valid work contracts",
    },
    price: { ar: "64.99 درهم", en: "AED 64.99" },
    themeClass: "membership-theme-platinum",
    benefits: [
      { ar: "خصومات واسعة في المتاجر والمطاعم والخدمات.", en: "Wide discounts at stores, restaurants, and services." },
      { ar: "عروض مميزة على الفنادق ووجهات السفر.", en: "Special offers on hotels and travel destinations." },
      { ar: "خصومات على التذاكر الترفيهية والمعالم السياحية.", en: "Discounts on entertainment tickets and tourist attractions." },
      { ar: "عروض على إيجار السيارات وخدمات النقل.", en: "Offers on car rentals and transport services." },
      { ar: "بطاقة رقمية فورية عبر تطبيق إسعاد.", en: "Instant digital card via the Esaad app." },
    ],
    documents: [
      { ar: "بطاقة الهوية الإماراتية سارية المفعول", en: "Valid Emirates ID" },
      { ar: "إقامة سارية وخطاب توظيف أو عقد عمل ساري", en: "Valid residency and an employment letter or valid work contract" },
      { ar: "صورة شخصية حديثة", en: "Recent personal photo" },
    ],
    details: [
      { label: { ar: "قيمة البطاقة", en: "Card fee" }, value: { ar: "64.99 درهم (التجديد 4.99 درهم)", en: "AED 64.99 (renewal AED 4.99)" } },
      { label: { ar: "الفئة المستحقة", en: "Eligible category" }, value: { ar: "المقيمون الموظفون", en: "Resident employees" } },
      { label: { ar: "نطاق الاستخدام", en: "Usage scope" }, value: { ar: "داخل الإمارات وخارجها", en: "Inside and outside the UAE" } },
      { label: { ar: "البطاقة الرقمية", en: "Digital card" }, value: { ar: "فورية", en: "Instant" } },
    ],
    faqs: [
      {
        q: { ar: "من يحق له الحصول على هذه البطاقة؟", en: "Who is eligible for this card?" },
        a: {
          ar: "يحق للموظفين المقيمين في دولة الإمارات بعقود عمل سارية التقدم بطلب هذه البطاقة. تُرفق الإقامة السارية وخطاب التوظيف أو عقد العمل مع الهوية الإماراتية، ورسوم الإصدار 64.99 درهم.",
          en: "Employed residents in the UAE with valid work contracts can apply for this card. Attach your valid residency and employment letter or work contract along with your Emirates ID. The issuance fee is AED 64.99.",
        },
      },
      ...sharedFaqs,
    ],
  },
];

export const getTierBySlug = (slug: string) =>
  membershipTiers.find((tier) => tier.slug === slug);

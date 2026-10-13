// Emirates → cities → areas (Arabic / English names)
export interface UaeLocation {
  ar: string;
  en: string;
}

export const UAE_LOCATIONS: Record<string, { ar: string; en: string; cities: Record<string, { ar: string; en: string; areas: UaeLocation[] }> }> = {
  "أبوظبي": {
    ar: "أبوظبي", en: "Abu Dhabi",
    cities: {
      "أبوظبي": {
        ar: "أبوظبي", en: "Abu Dhabi City",
        areas: [
          { ar: "الكورنيش", en: "Corniche" }, { ar: "الخالدية", en: "Al Khalidiyah" },
          { ar: "المرور", en: "Al Murror" }, { ar: "الزاهية", en: "Al Zahiyah" },
          { ar: "البطين", en: "Al Bateen" }, { ar: "المشرف", en: "Al Mushrif" },
          { ar: "الروضة", en: "Al Rowdah" }, { ar: "مدينة خليفة", en: "Khalifa City" },
          { ar: "مدينة محمد بن زايد", en: "Mohammed Bin Zayed City" }, { ar: "الشامخة", en: "Al Shamkha" },
          { ar: "جزيرة الريم", en: "Al Reem Island" }, { ar: "جزيرة ياس", en: "Yas Island" },
          { ar: "جزيرة السعديات", en: "Saadiyat Island" }, { ar: "بني ياس", en: "Baniyas" },
          { ar: "الشهامة", en: "Al Shahama" }, { ar: "أخرى", en: "Other" },
        ],
      },
      "العين": {
        ar: "العين", en: "Al Ain",
        areas: [
          { ar: "المركز", en: "City Center" }, { ar: "الجيمي", en: "Al Jimi" },
          { ar: "المويجعي", en: "Al Muwaiji" }, { ar: "الصاروج", en: "Al Sarooj" },
          { ar: "زاخر", en: "Zakher" }, { ar: "الفوعة", en: "Al Foah" },
          { ar: "الهيلي", en: "Al Hili" }, { ar: "أخرى", en: "Other" },
        ],
      },
      "الظفرة": {
        ar: "الظفرة", en: "Al Dhafra",
        areas: [
          { ar: "مدينة زايد", en: "Madinat Zayed" }, { ar: "ليوا", en: "Liwa" },
          { ar: "غياثي", en: "Ghayathi" }, { ar: "السلع", en: "Al Sila" },
          { ar: "الرويس", en: "Ruwais" }, { ar: "أخرى", en: "Other" },
        ],
      },
    },
  },
  "دبي": {
    ar: "دبي", en: "Dubai",
    cities: {
      "دبي": {
        ar: "دبي", en: "Dubai",
        areas: [
          { ar: "ديرة", en: "Deira" }, { ar: "بر دبي", en: "Bur Dubai" },
          { ar: "الكرامة", en: "Al Karama" }, { ar: "الجميرا", en: "Jumeirah" },
          { ar: "أم سقيم", en: "Umm Suqeim" }, { ar: "البرشاء", en: "Al Barsha" },
          { ar: "القوز", en: "Al Quoz" }, { ar: "الوارق", en: "Al Warqa" },
          { ar: "مردف", en: "Mirdif" }, { ar: "المزهر", en: "Al Mizhar" },
          { ar: "الراشدية", en: "Al Rashidiya" }, { ar: "القصيص", en: "Al Qusais" },
          { ar: "النهدة", en: "Al Nahda" }, { ar: "المدينة العالمية", en: "International City" },
          { ar: "دبي مارينا", en: "Dubai Marina" }, { ar: "جميرا بيتش ريزيدنس", en: "JBR" },
          { ar: "نخلة جميرا", en: "Palm Jumeirah" }, { ar: "داون تاون دبي", en: "Downtown Dubai" },
          { ar: "الخليج التجاري", en: "Business Bay" }, { ar: "دبي هيلز", en: "Dubai Hills" },
          { ar: "الينابيع", en: "The Springs" }, { ar: "المرابع العربية", en: "Arabian Ranches" },
          { ar: "دبي لاند", en: "Dubailand" }, { ar: "أخرى", en: "Other" },
        ],
      },
      "حتا": {
        ar: "حتا", en: "Hatta",
        areas: [{ ar: "حتا", en: "Hatta" }, { ar: "أخرى", en: "Other" }],
      },
    },
  },
  "الشارقة": {
    ar: "الشارقة", en: "Sharjah",
    cities: {
      "الشارقة": {
        ar: "الشارقة", en: "Sharjah City",
        areas: [
          { ar: "النهدة", en: "Al Nahda" }, { ar: "الخان", en: "Al Khan" },
          { ar: "المجاز", en: "Al Majaz" }, { ar: "القاسمية", en: "Al Qasimia" },
          { ar: "النباعة", en: "Al Nabba" }, { ar: "اليرموك", en: "Al Yarmook" },
          { ar: "الطوارق", en: "Al Taawun" }, { ar: "مويلح", en: "Muwaileh" },
          { ar: "الرولة", en: "Al Rolla" }, { ar: "الحزام الأخضر", en: "Green Belt" },
          { ar: "أخرى", en: "Other" },
        ],
      },
      "خورفكان": {
        ar: "خورفكان", en: "Khor Fakkan",
        areas: [{ ar: "خورفكان", en: "Khor Fakkan" }, { ar: "أخرى", en: "Other" }],
      },
      "كلباء": {
        ar: "كلباء", en: "Kalba",
        areas: [{ ar: "كلباء", en: "Kalba" }, { ar: "أخرى", en: "Other" }],
      },
      "الذيد": {
        ar: "الذيد", en: "Al Dhaid",
        areas: [{ ar: "الذيد", en: "Al Dhaid" }, { ar: "أخرى", en: "Other" }],
      },
    },
  },
  "عجمان": {
    ar: "عجمان", en: "Ajman",
    cities: {
      "عجمان": {
        ar: "عجمان", en: "Ajman",
        areas: [
          { ar: "الراشدية", en: "Al Rashidiya" }, { ar: "النخيل", en: "Al Nakheel" },
          { ar: "الجرف", en: "Al Jurf" }, { ar: "المويهات", en: "Al Mowaihat" },
          { ar: "الروضة", en: "Al Rawda" }, { ar: "الحميدية", en: "Al Hamidiya" },
          { ar: "الزهراء", en: "Al Zahra" }, { ar: "أخرى", en: "Other" },
        ],
      },
      "مصفوت": {
        ar: "مصفوت", en: "Masfout",
        areas: [{ ar: "مصفوت", en: "Masfout" }, { ar: "أخرى", en: "Other" }],
      },
    },
  },
  "أم القيوين": {
    ar: "أم القيوين", en: "Umm Al Quwain",
    cities: {
      "أم القيوين": {
        ar: "أم القيوين", en: "Umm Al Quwain",
        areas: [
          { ar: "المدينة القديمة", en: "Old Town" }, { ar: "السلمة", en: "Al Salama" },
          { ar: "الرملة", en: "Al Ramla" }, { ar: "فلج المعلا", en: "Falaj Al Mualla" },
          { ar: "أخرى", en: "Other" },
        ],
      },
    },
  },
  "رأس الخيمة": {
    ar: "رأس الخيمة", en: "Ras Al Khaimah",
    cities: {
      "رأس الخيمة": {
        ar: "رأس الخيمة", en: "Ras Al Khaimah",
        areas: [
          { ar: "النخيل", en: "Al Nakheel" }, { ar: "الظيت", en: "Al Dhait" },
          { ar: "الجزيرة الحمراء", en: "Al Jazirah Al Hamra" }, { ar: "الحمرا", en: "Al Hamra" },
          { ar: "خور خوير", en: "Khor Khwair" }, { ar: "شعم", en: "Sha'am" },
          { ar: "أخرى", en: "Other" },
        ],
      },
    },
  },
  "الفجيرة": {
    ar: "الفجيرة", en: "Fujairah",
    cities: {
      "الفجيرة": {
        ar: "الفجيرة", en: "Fujairah City",
        areas: [
          { ar: "الفصيل", en: "Al Faseel" }, { ar: "الغرفة", en: "Al Ghurfa" },
          { ar: "مريشيد", en: "Merashid" }, { ar: "قدفع", en: "Qidfa" },
          { ar: "أخرى", en: "Other" },
        ],
      },
      "دبا الفجيرة": {
        ar: "دبا الفجيرة", en: "Dibba Al Fujairah",
        areas: [{ ar: "دبا الفجيرة", en: "Dibba" }, { ar: "أخرى", en: "Other" }],
      },
    },
  },
};

export const getEmirates = () => Object.values(UAE_LOCATIONS);
export const getCities = (emirate: string) =>
  emirate && UAE_LOCATIONS[emirate] ? Object.values(UAE_LOCATIONS[emirate].cities) : [];
export const getAreas = (emirate: string, city: string) =>
  emirate && city && UAE_LOCATIONS[emirate]?.cities[city]
    ? UAE_LOCATIONS[emirate].cities[city].areas
    : [];

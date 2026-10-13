// UAE Bank BIN data for card identification
export interface BankInfo {
  name: string;
  nameAr: string;
  color: string;
  cardType?: "visa" | "mastercard" | "amex";
  category?: string;
  categoryAr?: string;
}

const uaeBins: Record<string, BankInfo> = {
  // Emirates NBD
  "458818": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "431205": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "489505": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "427768": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "458819": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "489506": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "visa", category: "Infinite", categoryAr: "إنفينيت" },
  "524297": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "524300": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "mastercard", category: "World", categoryAr: "وورلد" },
  "531462": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "mastercard", category: "World", categoryAr: "وورلد" },
  "547012": { name: "Emirates NBD", nameAr: "الإمارات دبي الوطني", color: "#1a3a6b", cardType: "mastercard", category: "Titanium", categoryAr: "تيتانيوم" },

  // ADCB
  "431940": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "457865": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "428671": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "457866": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "428672": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "visa", category: "Infinite", categoryAr: "إنفينيت" },
  "531463": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "524298": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "mastercard", category: "World", categoryAr: "وورلد" },
  "547642": { name: "ADCB", nameAr: "أبوظبي التجاري", color: "#006838", cardType: "mastercard", category: "Titanium", categoryAr: "تيتانيوم" },

  // FAB (First Abu Dhabi Bank)
  "468564": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "428541": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "459299": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "468565": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Infinite", categoryAr: "إنفينيت" },
  "459300": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Signature", categoryAr: "سيجنتشر" },
  "428542": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531464": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "547013": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "mastercard", category: "World Elite", categoryAr: "وورلد إيليت" },
  "524299": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "mastercard", category: "Titanium", categoryAr: "تيتانيوم" },
  "376528": { name: "FAB", nameAr: "أبوظبي الأول", color: "#c6a961", cardType: "amex", category: "Credit", categoryAr: "ائتمانية" },

  // Mashreq Bank
  "404287": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "428506": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "489534": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "404288": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "489535": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "visa", category: "Infinite", categoryAr: "إنفينيت" },
  "531465": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "547014": { name: "Mashreq", nameAr: "المشرق", color: "#e8621a", cardType: "mastercard", category: "World", categoryAr: "وورلد" },

  // Dubai Islamic Bank
  "457111": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "422817": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "457112": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "457113": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "visa", category: "Infinite", categoryAr: "إنفينيت" },
  "531466": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "547015": { name: "DIB", nameAr: "دبي الإسلامي", color: "#00695c", cardType: "mastercard", category: "World", categoryAr: "وورلد" },

  // RAK Bank
  "432227": { name: "RAKBANK", nameAr: "رأس الخيمة الوطني", color: "#ed1c24", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "489536": { name: "RAKBANK", nameAr: "رأس الخيمة الوطني", color: "#ed1c24", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "432228": { name: "RAKBANK", nameAr: "رأس الخيمة الوطني", color: "#ed1c24", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531467": { name: "RAKBANK", nameAr: "رأس الخيمة الوطني", color: "#ed1c24", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "547016": { name: "RAKBANK", nameAr: "رأس الخيمة الوطني", color: "#ed1c24", cardType: "mastercard", category: "Titanium", categoryAr: "تيتانيوم" },

  // Commercial Bank of Dubai
  "421048": { name: "CBD", nameAr: "دبي التجاري", color: "#003d6b", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "428520": { name: "CBD", nameAr: "دبي التجاري", color: "#003d6b", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "421049": { name: "CBD", nameAr: "دبي التجاري", color: "#003d6b", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531468": { name: "CBD", nameAr: "دبي التجاري", color: "#003d6b", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },

  // Sharjah Islamic Bank
  "458895": { name: "SIB", nameAr: "الشارقة الإسلامي", color: "#006633", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "458896": { name: "SIB", nameAr: "الشارقة الإسلامي", color: "#006633", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531469": { name: "SIB", nameAr: "الشارقة الإسلامي", color: "#006633", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },

  // Abu Dhabi Islamic Bank
  "468202": { name: "ADIB", nameAr: "أبوظبي الإسلامي", color: "#8b6914", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "428694": { name: "ADIB", nameAr: "أبوظبي الإسلامي", color: "#8b6914", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "468203": { name: "ADIB", nameAr: "أبوظبي الإسلامي", color: "#8b6914", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531470": { name: "ADIB", nameAr: "أبوظبي الإسلامي", color: "#8b6914", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
  "547017": { name: "ADIB", nameAr: "أبوظبي الإسلامي", color: "#8b6914", cardType: "mastercard", category: "World", categoryAr: "وورلد" },

  // Emirates Islamic
  "431206": { name: "EI", nameAr: "الإمارات الإسلامي", color: "#00a651", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "427769": { name: "EI", nameAr: "الإمارات الإسلامي", color: "#00a651", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },
  "431207": { name: "EI", nameAr: "الإمارات الإسلامي", color: "#00a651", cardType: "visa", category: "Platinum", categoryAr: "بلاتينيوم" },
  "531471": { name: "EI", nameAr: "الإمارات الإسلامي", color: "#00a651", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },

  // Ajman Bank
  "489580": { name: "Ajman Bank", nameAr: "مصرف عجمان", color: "#1a237e", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "489581": { name: "Ajman Bank", nameAr: "مصرف عجمان", color: "#1a237e", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },

  // National Bank of Fujairah
  "421738": { name: "NBF", nameAr: "الفجيرة الوطني", color: "#004d40", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "421739": { name: "NBF", nameAr: "الفجيرة الوطني", color: "#004d40", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },

  // National Bank of Umm Al Qaiwain
  "428700": { name: "NBQ", nameAr: "أم القيوين الوطني", color: "#0d47a1", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },

  // Bank of Sharjah
  "421050": { name: "BoS", nameAr: "بنك الشارقة", color: "#1b5e20", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },

  // United Arab Bank
  "457867": { name: "UAB", nameAr: "العربي المتحد", color: "#b71c1c", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "531472": { name: "UAB", nameAr: "العربي المتحد", color: "#b71c1c", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },

  // Finance House
  "489582": { name: "FH", nameAr: "فاينانس هاوس", color: "#4a148c", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },

  // Al Hilal Bank
  "468204": { name: "Al Hilal", nameAr: "الهلال", color: "#f57f17", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "468205": { name: "Al Hilal", nameAr: "الهلال", color: "#f57f17", cardType: "visa", category: "Debit", categoryAr: "خصم مباشر" },

  // Invest Bank
  "421051": { name: "Invest Bank", nameAr: "إنفست بنك", color: "#263238", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },

  // Noor Bank (merged with DIB)
  "457114": { name: "Noor Bank", nameAr: "نور بنك", color: "#ff6f00", cardType: "visa", category: "Credit", categoryAr: "ائتمانية" },
  "531473": { name: "Noor Bank", nameAr: "نور بنك", color: "#ff6f00", cardType: "mastercard", category: "Credit", categoryAr: "ائتمانية" },
};

// Fallback: detect card network from first digit
function detectCardType(cardNumber: string): "visa" | "mastercard" | "amex" | null {
  const num = cardNumber.replace(/\s/g, "");
  if (!num.length) return null;
  if (num.startsWith("4")) return "visa";
  if (num.startsWith("5") && num.length >= 2 && parseInt(num[1]) >= 1 && parseInt(num[1]) <= 5) return "mastercard";
  if (num.startsWith("34") || num.startsWith("37")) return "amex";
  return null;
}

export function getBankByBin(cardNumber: string): BankInfo | null {
  const num = cardNumber.replace(/\s/g, "");
  if (num.length < 6) return null;
  const bin = num.slice(0, 6);
  const info = uaeBins[bin];
  if (info) return info;
  return null;
}

export function getCardType(cardNumber: string): "visa" | "mastercard" | "amex" | null {
  const num = cardNumber.replace(/\s/g, "");
  if (num.length < 6) return detectCardType(num);
  const bin = num.slice(0, 6);
  const info = uaeBins[bin];
  if (info?.cardType) return info.cardType;
  return detectCardType(num);
}

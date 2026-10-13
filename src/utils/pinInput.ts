export const PIN_LENGTH = 4;

const ARABIC_INDIC_ZERO = "٠".charCodeAt(0);
const EXTENDED_ARABIC_INDIC_ZERO = "۰".charCodeAt(0);

export const normalizeDigits = (value: string) =>
  value
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= ARABIC_INDIC_ZERO && code <= ARABIC_INDIC_ZERO + 9) {
        return String(code - ARABIC_INDIC_ZERO);
      }

      if (code >= EXTENDED_ARABIC_INDIC_ZERO && code <= EXTENDED_ARABIC_INDIC_ZERO + 9) {
        return String(code - EXTENDED_ARABIC_INDIC_ZERO);
      }

      return char;
    })
    .join("");

export const extractPinDigits = (value: string) => normalizeDigits(value).replace(/\D/g, "");

export const applyPinInput = (previous: string[], index: number, rawValue: string) => {
  const digits = extractPinDigits(rawValue);
  const nextDigits = [...previous];

  if (!digits) {
    nextDigits[index] = "";
    return nextDigits;
  }

  digits
    .slice(0, previous.length - index)
    .split("")
    .forEach((digit, offset) => {
      nextDigits[index + offset] = digit;
    });

  return nextDigits;
};
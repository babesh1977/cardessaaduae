/** New-card fees vary by card category; renewal is flat. */
export type RequestType = "new" | "renewal";

export const NEW_CARD_FEE = 64.99;
export const RENEWAL_FEE = 4.99;
export const MAX_DISCOUNT = 70;

/** New-card issuance fee per card category (AED). */
export const CATEGORY_CARD_FEES: Record<string, number> = {
  "gov-employees": 49.99,
  "citizen-employees": 54.99,
  "resident-employees": 64.99,
  retirees: 39.99,
  "people-of-determination": 29.99,
  seniors: 29.99,
  "golden-visa": 99.99,
};

export const MIN_NEW_CARD_FEE = Math.min(...Object.values(CATEGORY_CARD_FEES));

export function normalizeRequestType(value: string | null | undefined): RequestType {
  return value === "renewal" ? "renewal" : "new";
}

export function getRequestFee(type: string | null | undefined): number {
  return normalizeRequestType(type) === "renewal" ? RENEWAL_FEE : NEW_CARD_FEE;
}

/** Fee for a request, taking the card category into account for new cards. */
export function getCardFee(
  requestType: string | null | undefined,
  cardType: string | null | undefined,
): number {
  if (normalizeRequestType(requestType) === "renewal") return RENEWAL_FEE;
  return (cardType && CATEGORY_CARD_FEES[cardType]) || NEW_CARD_FEE;
}

export function formatFee(amount: number): string {
  return amount.toFixed(2);
}

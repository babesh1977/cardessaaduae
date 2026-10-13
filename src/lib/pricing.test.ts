import { describe, it, expect } from "vitest";
import { getRequestFee, getCardFee, CATEGORY_CARD_FEES } from "./pricing";

describe("request fees", () => {
  it("renewal costs 4.99 AED", () => {
    expect(getRequestFee("renewal")).toBe(4.99);
  });
  it("new card defaults to 64.99 AED", () => {
    expect(getRequestFee("new")).toBe(64.99);
    expect(getRequestFee(null)).toBe(64.99);
  });
});

describe("per-category new card fees", () => {
  it("renewal is 4.99 AED for every category", () => {
    for (const category of Object.keys(CATEGORY_CARD_FEES)) {
      expect(getCardFee("renewal", category)).toBe(4.99);
    }
  });
  it("people of determination and seniors cost 29.99 AED", () => {
    expect(getCardFee("new", "people-of-determination")).toBe(29.99);
    expect(getCardFee("new", "seniors")).toBe(29.99);
  });
  it("retirees cost 39.99 AED", () => {
    expect(getCardFee("new", "retirees")).toBe(39.99);
  });
  it("government employees cost 49.99 AED", () => {
    expect(getCardFee("new", "gov-employees")).toBe(49.99);
  });
  it("citizen employees cost 54.99 AED", () => {
    expect(getCardFee("new", "citizen-employees")).toBe(54.99);
  });
  it("resident employees cost 64.99 AED", () => {
    expect(getCardFee("new", "resident-employees")).toBe(64.99);
  });
  it("golden visa holders cost 99.99 AED", () => {
    expect(getCardFee("new", "golden-visa")).toBe(99.99);
  });
  it("unknown category falls back to 64.99 AED", () => {
    expect(getCardFee("new", "unknown")).toBe(64.99);
    expect(getCardFee("new", null)).toBe(64.99);
  });
});

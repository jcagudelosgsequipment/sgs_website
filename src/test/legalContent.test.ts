import { describe, expect, it } from "vitest";

import { PRIVACY_SECTIONS, TERMS_PLAIN_TEXT, TERMS_SECTIONS, pdfSafeText } from "@/lib/legalContent";

describe("legal content", () => {
  it("includes the privacy cookies section and quote payment terms", () => {
    expect(PRIVACY_SECTIONS.some((section) => section.heading.includes("cookies"))).toBe(true);
    expect(TERMS_SECTIONS.some((section) => section.heading === "PAYMENT AND PRICE")).toBe(true);
    expect(TERMS_PLAIN_TEXT).toContain("1.5% per month");
    expect(TERMS_PLAIN_TEXT).toContain("State of Florida");
    expect(pdfSafeText("SGS’s “warranty”")).toBe('SGS\'s "warranty"');
  });
});

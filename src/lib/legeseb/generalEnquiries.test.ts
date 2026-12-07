import { describe, expect, it } from "vitest";
import { answerGeneralEnquiry } from "./generalEnquiries";

describe("General enquiry scope", () => {
  it("answers general lead-finder questions without escalation", () => {
    expect(answerGeneralEnquiry("How do I find leads?").needsSupport).toBe(false);
  });
  it.each(["My account has a billing error", "The search is broken", "I need a human", "Explain quantum computing", "Reset my password"])("routes complex or unsupported enquiries to support: %s", (question) => {
    expect(answerGeneralEnquiry(question).needsSupport).toBe(true);
  });
});
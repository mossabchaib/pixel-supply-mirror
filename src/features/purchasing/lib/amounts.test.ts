import { describe, expect, it } from "vitest";
import { lineTotal, normalizeAmountInput, parseAmount, toAmount } from "./amounts";

describe("amounts", () => {
  it("normalizes digits, separators and junk", () => {
    expect(normalizeAmountInput("١٢٫٥")).toBe("12.5");
    expect(normalizeAmountInput("1,5")).toBe("1.5");
    expect(normalizeAmountInput("1.2.3")).toBe("1.23");
    expect(normalizeAmountInput("-5abc")).toBe("5");
  });

  it("treats empty and invalid input as 0", () => {
    expect(toAmount("")).toBe(0);
    expect(toAmount(undefined)).toBe(0);
    expect(toAmount(".")).toBe(0);
    expect(parseAmount(".").invalid).toBe(true);
    expect(parseAmount("").empty).toBe(true);
  });

  it("multiplies without floating point noise", () => {
    expect(lineTotal(3, 0.1)).toBe(0.3);
    expect(lineTotal(1.5, 2.25)).toBe(3.38);
  });
});

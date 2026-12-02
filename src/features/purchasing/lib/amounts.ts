const DIGITS: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
  "۰": "0",
  "۱": "1",
  "۲": "2",
  "۳": "3",
  "۴": "4",
  "۵": "5",
  "۶": "6",
  "۷": "7",
  "۸": "8",
  "۹": "9",
};

/**
 * Cleans what the user typed so it is always something Number() understands: Arabic-Indic digits become
 * 0-9, "," and "٫" become ".", and every other character (and any second ".") is dropped.
 */
export function normalizeAmountInput(text: string): string {
  const mapped = Array.from(
    text,
    (char) => DIGITS[char] ?? (char === "," || char === "٫" ? "." : char),
  ).join("");
  const cleaned = mapped.replace(/[^0-9.]/g, "");
  const firstDot = cleaned.indexOf(".");
  return firstDot === -1
    ? cleaned
    : cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, "");
}

export function parseAmount(text: string): {
  empty: boolean;
  invalid: boolean;
  value: number | null;
} {
  const cleaned = normalizeAmountInput(text).trim();
  if (cleaned === "") return { empty: true, invalid: false, value: null };
  const value = Number(cleaned);
  const invalid = !Number.isFinite(value) || value < 0;
  return { empty: false, invalid, value: invalid ? null : value };
}

/** Empty or invalid input counts as 0. */
export const toAmount = (text: string | undefined): number => parseAmount(text ?? "").value ?? 0;

export const round2 = (value: number) => Math.round(value * 100) / 100;

/** line total = quantity x unit price, rounded to cents so the lines add up to the grand total shown. */
export const lineTotal = (qty: number, price: number) => round2(qty * price);

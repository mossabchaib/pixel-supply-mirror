import { describe, expect, it } from "vitest";
import { PRINT_CSS, buildPrintDocument } from "./printElement";

describe("buildPrintDocument", () => {
  it("is an RTL A4 document that contains only the element and its page rules", () => {
    const element = document.createElement("div");
    element.textContent = "BL-0001";
    const html = buildPrintDocument(element, "BL <1>");

    expect(html).toContain('dir="rtl"');
    expect(html).toContain("@page");
    expect(PRINT_CSS).toContain("size: A4");
    expect(html).toContain("<title>BL &lt;1&gt;</title>");
    expect(html).toContain("<div>BL-0001</div>");
  });
});

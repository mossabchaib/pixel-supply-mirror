import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { PurchaseRequestDetails } from "../api/usePurchaseRequests";
import { formatMoney } from "../lib/format";
import { PurchaseItemsEditor } from "./PurchaseItemsEditor";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/lib/i18n", () => ({ default: { language: "ar", t: (key: string) => key } }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const item = (id: string, name: string, purchased_qty = 0, unit_price: number | null = null) => ({
  id,
  product_id: `p-${id}`,
  required_qty: 10,
  purchased_qty,
  unit_price,
  products: { name, sku: `SKU-${id}`, unit: "kg" },
});

const makeRequest = (items: ReturnType<typeof item>[], status = "in_progress") =>
  ({ id: "r1", status, purchase_request_items: items }) as unknown as PurchaseRequestDetails;

function renderEditor(request: PurchaseRequestDetails) {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <PurchaseItemsEditor request={request} stock={undefined} canEdit />
    </QueryClientProvider>,
  );
}

const input = (index: number) => {
  const element = screen.getAllByRole("textbox")[index];
  if (!element) throw new Error(`input ${index} not found`);
  return element as HTMLInputElement;
};
const lineTotal = (id: string) => screen.getByTestId(`line-total-${id}`).textContent;
const grandTotal = () => screen.getByTestId("grand-total").textContent;

describe("PurchaseItemsEditor live totals", () => {
  it("recomputes line and grand totals on every keystroke", () => {
    renderEditor(makeRequest([item("a", "A"), item("b", "B")]));
    const [qtyA, priceA, qtyB, priceB] = [input(0), input(1), input(2), input(3)];

    expect(grandTotal()).toBe(formatMoney(0));

    fireEvent.change(qtyA, { target: { value: "3" } });
    expect(lineTotal("a")).toBe(formatMoney(0)); // no price yet: empty counts as 0

    fireEvent.change(priceA, { target: { value: "2" } });
    expect(lineTotal("a")).toBe(formatMoney(6));
    expect(grandTotal()).toBe(formatMoney(6));

    fireEvent.change(priceA, { target: { value: "2." } }); // in-progress typing
    expect(lineTotal("a")).toBe(formatMoney(6));
    fireEvent.change(priceA, { target: { value: "2.5" } });
    expect(lineTotal("a")).toBe(formatMoney(7.5));

    fireEvent.change(qtyB, { target: { value: "4" } });
    fireEvent.change(priceB, { target: { value: "1.25" } });
    expect(lineTotal("b")).toBe(formatMoney(5));
    expect(grandTotal()).toBe(formatMoney(12.5));

    fireEvent.change(qtyA, { target: { value: "" } }); // emptied input counts as 0
    expect(lineTotal("a")).toBe(formatMoney(0));
    expect(grandTotal()).toBe(formatMoney(5));
  });

  it("accepts Arabic-Indic digits and a decimal comma", () => {
    renderEditor(makeRequest([item("a", "A")]));
    const [qty, price] = [input(0), input(1)];
    fireEvent.change(qty, { target: { value: "٤" } });
    fireEvent.change(price, { target: { value: "٢,٥" } });
    expect(qty.value).toBe("4");
    expect(price.value).toBe("2.5");
    expect(grandTotal()).toBe(formatMoney(10));
  });

  it("starts from the saved values and keeps them when nothing is typed", () => {
    renderEditor(makeRequest([item("a", "A", 5, 3)]));
    expect(lineTotal("a")).toBe(formatMoney(15));
    expect(grandTotal()).toBe(formatMoney(15));
  });

  it("shows saved totals for a closed request (no inputs)", () => {
    renderEditor(makeRequest([item("a", "A", 2, 4)], "purchased"));
    expect(screen.queryAllByRole("textbox")).toHaveLength(0);
    expect(grandTotal()).toBe(formatMoney(8));
  });
});

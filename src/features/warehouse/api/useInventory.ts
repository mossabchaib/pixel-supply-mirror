import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { WarehouseError } from "./errors";

type Product = Database["public"]["Tables"]["products"]["Row"];

export type InventoryRow = {
  product: Product;
  /** id of the central-warehouse stock row, or null when the product has no stock row yet */
  stockId: string | null;
  quantity: number;
  reserved: number;
  available: number;
  /** same rule as the database low-stock notification: available < min_stock_level */
  isLow: boolean;
};

/** Products with their central-warehouse stock (stock.branch_id IS NULL). */
export function useInventory() {
  return useQuery({
    queryKey: ["warehouse", "inventory"],
    queryFn: async (): Promise<InventoryRow[]> => {
      const { data, error } = await supabase.from("products").select("*, stock(*)").order("name");
      if (error) throw error;
      return data.map(({ stock, ...product }) => {
        const central = stock.find((s) => s.branch_id === null);
        const quantity = Number(central?.quantity ?? 0);
        const reserved = Number(central?.reserved_quantity ?? 0);
        const available = quantity - reserved;
        return {
          product,
          stockId: central?.id ?? null,
          quantity,
          reserved,
          available,
          isLow: available < Number(product.min_stock_level),
        };
      });
    },
  });
}

export type SaveProductInput = {
  id?: string | undefined;
  stockId: string | null;
  name: string;
  sku: string;
  unit: string;
  min_stock_level: number;
  is_active: boolean;
  quantity: number;
};

export function useSaveProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: SaveProductInput) => {
      const fields = {
        name: input.name,
        sku: input.sku,
        unit: input.unit,
        min_stock_level: input.min_stock_level,
        is_active: input.is_active,
      };
      let productId = input.id;
      if (productId) {
        const { error } = await supabase.from("products").update(fields).eq("id", productId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("products")
          .insert(fields)
          .select("id")
          .single();
        if (error) throw error;
        productId = data.id;
      }
      const stockResult = input.stockId
        ? await supabase.from("stock").update({ quantity: input.quantity }).eq("id", input.stockId)
        : await supabase
            .from("stock")
            .insert({ product_id: productId, branch_id: null, quantity: input.quantity });
      if (stockResult.error) {
        // product row is already saved; the user can reopen it and save the quantity again
        if (!input.id) throw new WarehouseError("STOCK_SAVE_FAILED");
        throw stockResult.error;
      }
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ["warehouse"] }),
  });
}

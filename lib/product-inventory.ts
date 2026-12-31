import type { Product, SizeInventory } from "@/data/products";

export function getSizeInventoryQuantity(
  inventory: SizeInventory[] | null | undefined,
  size: string,
) {
  if (inventory == null) return null;
  return inventory.find((entry) => entry.size === size)?.quantity ?? 0;
}

export function isSizeAvailable(
  sizes: string[],
  inventory: SizeInventory[] | null | undefined,
  size: string,
) {
  if (!sizes.includes(size)) return false;
  const quantity = getSizeInventoryQuantity(inventory, size);
  return quantity === null || quantity > 0;
}

export function isProductSoldOut(product: Pick<Product, "sizes" | "sizeInventory">) {
  return product.sizeInventory != null &&
    product.sizes.every((size) => !isSizeAvailable(product.sizes, product.sizeInventory, size));
}

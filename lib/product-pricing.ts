import type { Product } from "@/data/products";

export function getProductPrice(product: Pick<Product, "price" | "salePrice">) {
  const salePrice = product.salePrice;
  return typeof salePrice === "number" && salePrice > 0 && salePrice < product.price
    ? salePrice
    : product.price;
}

export function getSaleAmount(product: Pick<Product, "price" | "salePrice">) {
  return product.price - getProductPrice(product);
}

import "server-only";

import { cache } from "react";
import type { Filter } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { products, type Product } from "@/data/products";

type StoredProduct = Product & {
  createdAt?: string;
  updatedAt?: string;
};

type ProductRecord = StoredProduct & { _id?: unknown };

type RailProductOrder = {
  _id: string;
  productIds: string[];
};

export const RAIL_PRODUCT_ORDER_ID = "hanger-rail";

type ProductPageOptions = {
  page?: number;
  pageSize?: number;
  includeInactive?: boolean;
  categories?: string[];
};

type ProductPage = {
  products: Product[];
  page: number;
  pageSize: number;
  total: number;
};

const productProjection = {
  _id: 0,
  id: 1,
  name: 1,
  price: 1,
  salePrice: 1,
  isActive: 1,
  category: 1,
  image: 1,
  backImage: 1,
  galleryImages: 1,
  hangerImage: 1,
  hangerBackImage: 1,
  description: 1,
  details: 1,
  colors: 1,
  sizes: 1,
  sizeInventory: 1,
  createdAt: 1,
} as const;

function toProduct(document: ProductRecord): Product {
  return {
    id: document.id,
    name: document.name,
    price: document.price,
    salePrice: document.salePrice,
    isActive: document.isActive,
    category: document.category,
    image: document.image,
    backImage: document.backImage,
    galleryImages: document.galleryImages?.length
      ? document.galleryImages
      : [...new Set([document.image, document.backImage])],
    hangerImage: document.hangerImage,
    hangerBackImage: document.hangerBackImage,
    description: document.description,
    details: document.details,
    colors: document.colors,
    sizes: document.sizes,
    sizeInventory: document.sizeInventory,
  };
}

function normalizedCategory(category: string) {
  return category.trim().toLowerCase().replace(/s$/, "");
}

function matchesCategory(product: Product, categories?: string[]) {
  return !categories?.length || categories.some(
    (category) => normalizedCategory(category) === normalizedCategory(product.category)
  );
}

function categoryRegexes(categories: string[]) {
  return categories.map((category) => {
    const singular = normalizedCategory(category).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`^${singular}s?$`, "i");
  });
}

function normalizedPage(value: number | undefined, fallback: number, maximum: number) {
  return Number.isInteger(value) && value !== undefined
    ? Math.max(1, Math.min(value, maximum))
    : fallback;
}

export async function getRailProductOrder() {
  const database = await getDatabase();
  const settings = await database
    .collection<RailProductOrder>("catalogSettings")
    .findOne({ _id: RAIL_PRODUCT_ORDER_ID });
  return settings?.productIds ?? [];
}

export function orderProductsForRail(productList: Product[], productIds: string[]) {
  const savedPositions = new Map(productIds.map((id, index) => [id, index]));

  return productList
    .map((product, index) => ({
      product,
      position: savedPositions.get(product.id) ?? productIds.length + index,
    }))
    .sort((left, right) => left.position - right.position)
    .map(({ product }) => product);
}

export async function getProducts({ includeInactive = false }: { includeInactive?: boolean } = {}) {
  const database = await getDatabase();
  const builtInIds = products.map((product) => product.id);
  const query: Filter<StoredProduct> = includeInactive
    ? {}
    : { $or: [{ id: { $in: builtInIds } }, { isActive: { $ne: false } }] };
  const storedProducts = await database
    .collection<StoredProduct>("products")
    .find(query, { projection: productProjection })
    .toArray();
  const storedById = new Map(storedProducts.map((product) => [product.id, product]));
  const builtInIdSet = new Set(builtInIds);

  const mergedProducts = [
    ...products.map((builtIn) => {
      const stored = storedById.get(builtIn.id);
      return stored ? { ...builtIn, ...toProduct(stored) } : builtIn;
    }),
    ...storedProducts
      .filter((product) => !builtInIdSet.has(product.id))
      .sort((left, right) => (right.createdAt ?? "").localeCompare(left.createdAt ?? ""))
      .map(toProduct),
  ];

  return includeInactive
    ? mergedProducts
    : mergedProducts.filter((product) => product.isActive !== false);
}

export async function getProductsByIds(
  ids: string[],
  { includeInactive = false }: { includeInactive?: boolean } = {},
) {
  const uniqueIds = [...new Set(ids)];
  if (uniqueIds.length === 0) return [];

  const database = await getDatabase();
  const storedProducts = await database
    .collection<StoredProduct>("products")
    .find({ id: { $in: uniqueIds } }, { projection: productProjection })
    .toArray();
  const storedById = new Map(storedProducts.map((product) => [product.id, product]));
  const productsById = new Map<string, Product>();

  for (const builtIn of products) {
    if (!uniqueIds.includes(builtIn.id)) continue;
    const stored = storedById.get(builtIn.id);
    productsById.set(builtIn.id, stored ? { ...builtIn, ...toProduct(stored) } : builtIn);
  }
  for (const stored of storedProducts) {
    if (!productsById.has(stored.id)) productsById.set(stored.id, toProduct(stored));
  }

  return uniqueIds
    .map((id) => productsById.get(id))
    .filter((product): product is Product => Boolean(product) && (includeInactive || product?.isActive !== false));
}

export async function getProductPage({
  page: requestedPage,
  pageSize: requestedPageSize,
  includeInactive = false,
  categories,
}: ProductPageOptions = {}): Promise<ProductPage> {
  const pageSize = normalizedPage(requestedPageSize, 12, 48);
  const requestedPageNumber = normalizedPage(requestedPage, 1, Number.MAX_SAFE_INTEGER);
  const database = await getDatabase();
  const builtInIds = products.map((product) => product.id);
  const storedBuiltIns = await database
    .collection<StoredProduct>("products")
    .find({ id: { $in: builtInIds } }, { projection: productProjection })
    .toArray();
  const builtInOverrides = new Map(storedBuiltIns.map((product) => [product.id, product]));
  const builtInProducts = products
    .map((builtIn) => {
      const stored = builtInOverrides.get(builtIn.id);
      return stored ? { ...builtIn, ...toProduct(stored) } : builtIn;
    })
    .filter((product) => (includeInactive || product.isActive !== false) && matchesCategory(product, categories));

  const customFilter: Filter<StoredProduct> = {
    id: { $nin: builtInIds },
    ...(includeInactive ? {} : { isActive: { $ne: false } }),
    ...(categories?.length ? { category: { $in: categoryRegexes(categories) } } : {}),
  };
  const customCollection = database.collection<StoredProduct>("products");
  const customCount = await customCollection.countDocuments(customFilter);
  const total = builtInProducts.length + customCount;
  const page = Math.min(requestedPageNumber, Math.max(1, Math.ceil(total / pageSize)));
  const offset = (page - 1) * pageSize;
  const pageBuiltIns = builtInProducts.slice(offset, offset + pageSize);
  const customSkip = Math.max(0, offset - builtInProducts.length);
  const customLimit = pageSize - pageBuiltIns.length;
  const pageCustomProducts = customLimit > 0 && customSkip < customCount
    ? await customCollection
      .find(customFilter, { projection: productProjection })
      .sort({ createdAt: -1 })
      .skip(customSkip)
      .limit(customLimit)
      .toArray()
    : [];

  return {
    products: [...pageBuiltIns, ...pageCustomProducts.map(toProduct)],
    page,
    pageSize,
    total,
  };
}

export async function getProductPageInRailOrder({
  page: requestedPage,
  pageSize: requestedPageSize,
  categories,
}: Pick<ProductPageOptions, "page" | "pageSize" | "categories"> = {}): Promise<ProductPage> {
  const pageSize = normalizedPage(requestedPageSize, 12, 48);
  const requestedPageNumber = normalizedPage(requestedPage, 1, Number.MAX_SAFE_INTEGER);
  const [products, productOrder] = await Promise.all([getProducts(), getRailProductOrder()]);
  const orderedProducts = orderProductsForRail(
    products.filter((product) => matchesCategory(product, categories)),
    productOrder
  );
  const total = orderedProducts.length;
  const page = Math.min(requestedPageNumber, Math.max(1, Math.ceil(total / pageSize)));
  const offset = (page - 1) * pageSize;

  return {
    products: orderedProducts.slice(offset, offset + pageSize),
    page,
    pageSize,
    total,
  };
}

export const getProductById = cache(async (
  id: string,
  { includeInactive = false }: { includeInactive?: boolean } = {},
) => {
  const database = await getDatabase();
  const stored = await database
    .collection<StoredProduct>("products")
    .findOne({ id }, { projection: productProjection });
  const builtIn = products.find((product) => product.id === id);
  const product = stored ? { ...builtIn, ...toProduct(stored) } : builtIn;

  if (!product || (!includeInactive && product.isActive === false)) return undefined;
  return product;
});

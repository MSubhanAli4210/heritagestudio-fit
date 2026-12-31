import { z } from "zod";

function isAllowedProductImage(value: string) {
  if (value.startsWith("/images/") && !value.includes("..")) return true;

  try {
    const url = new URL(value);
    return url.protocol === "https:" &&
      url.hostname === "res.cloudinary.com" &&
      url.pathname.includes("/heuristicstudio/products/");
  } catch {
    return false;
  }
}

export const productInputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  category: z.string().trim().min(1).max(60),
  price: z.number().int().min(1).max(10_000_000),
  salePrice: z.number().int().min(1).max(10_000_000).nullable(),
  image: z.string().trim().min(1, "Upload a front product image.").max(2048).refine(isAllowedProductImage, "Upload a valid front product image."),
  backImage: z.string().trim().min(1, "Upload a back product image.").max(2048).refine(isAllowedProductImage, "Upload a valid back product image."),
  galleryImages: z.array(
    z.string().trim().min(1).max(2048).refine(isAllowedProductImage, "Upload valid product images."),
  ).min(2, "Upload at least two product gallery images.").max(10, "A product can have up to 10 gallery images.").optional(),
  hangerImage: z.string().trim().min(1, "Upload a front hanger image.").max(2048).refine(isAllowedProductImage, "Upload a valid front hanger image."),
  hangerBackImage: z.string().trim().min(1, "Upload a back hanger image.").max(2048).refine(isAllowedProductImage, "Upload a valid back hanger image."),
  description: z.string().trim().min(1).max(1000),
  details: z.array(z.string().trim().min(1).max(180)).max(12).default([]),
  colors: z.array(z.string().trim().min(1).max(40)).min(1).max(20),
  sizes: z.array(z.string().trim().min(1).max(20)).min(1).max(20),
  sizeInventory: z.array(z.object({
    size: z.string().trim().min(1).max(20),
    quantity: z.number().int().min(0).max(1_000_000),
  })).max(20).nullable().optional(),
  isActive: z.boolean(),
}).superRefine((product, context) => {
  if (
    product.galleryImages &&
    (product.galleryImages[0] !== product.image || product.galleryImages[1] !== product.backImage)
  ) {
    context.addIssue({
      code: "custom",
      path: ["galleryImages"],
      message: "The first two gallery images must match the product's front and back customization images.",
    });
  }

  if (product.salePrice !== null && product.salePrice >= product.price) {
    context.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be lower than the regular price.",
    });
  }

  if (
    product.sizeInventory &&
    (
      product.sizeInventory.length !== product.sizes.length ||
      new Set(product.sizeInventory.map((entry) => entry.size)).size !== product.sizes.length ||
      product.sizes.some((size) => !product.sizeInventory?.some((entry) => entry.size === size))
    )
  ) {
    context.addIssue({
      code: "custom",
      path: ["sizeInventory"],
      message: "Enter a stock quantity for every available size.",
    });
  }
});

export type ProductInput = z.infer<typeof productInputSchema>;

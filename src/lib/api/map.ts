import type { ApiCategory, ApiProduct, Category, Product, VariantOptions } from "./types";

const FILTER_BY_SLUG: Record<string, Category["filter"]> = {
  "budget-friendly": "budgetFriendly",
  "ready-to-dispatch": "readyToDispatch",
  "best-sellers": "bestseller",
};

export function mapCategory(c: ApiCategory): Category {
  const filterFromApi =
    c.filter === "budgetFriendly" ||
    c.filter === "readyToDispatch" ||
    c.filter === "bestseller"
      ? c.filter
      : undefined;

  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    image: c.image,
    description: c.description,
    parentId: c.parentId ?? null,
    filter: filterFromApi ?? FILTER_BY_SLUG[c.slug],
  };
}

function normalizeVariantOptions(
  options: VariantOptions | undefined,
  size?: string,
  color?: string
): VariantOptions {
  const next: VariantOptions = {};
  if (options && typeof options === "object") {
    for (const [key, value] of Object.entries(options)) {
      if (key.trim() && value?.trim()) next[key.trim()] = value.trim();
    }
  }
  if (size?.trim() && !next.Size && !next.size) next.Size = size.trim();
  if (color?.trim() && !next.Colour && !next.Color && !next.color) {
    next.Colour = color.trim();
  }
  return next;
}

export function mapProduct(p: ApiProduct): Product {
  const colorImages: Record<string, string[]> = {};
  for (const g of p.colorGalleries ?? []) {
    colorImages[g.color] = g.images;
  }
  if (Object.keys(colorImages).length === 0) {
    for (const color of p.colors ?? []) {
      colorImages[color] = p.images;
    }
  }

  const variants = p.variants.map((v) => {
    const options = normalizeVariantOptions(v.options, v.size, v.color);
    return {
      id: v.id,
      sku: v.sku,
      options,
      size: options.Size || options.size || v.size || "",
      color:
        options.Colour || options.Color || options.color || v.color || "",
      price: v.price.selling,
      ...(v.price.original != null &&
      Number.isFinite(v.price.original) &&
      v.price.original > 0
        ? { compareAt: v.price.original }
        : {}),
      stock: v.stock,
      ...(v.image ? { image: v.image } : {}),
    };
  });

  const options =
    p.options?.map((o) => ({
      name: o.name,
      values: [...o.values],
    })) ?? [];

  const productType =
    p.productType === "simple" || p.productType === "variable"
      ? p.productType
      : options.length === 0 &&
          variants.every((v) => Object.keys(v.options).length === 0)
        ? "simple"
        : "variable";

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.categoryId,
    image: p.images[0] ?? "/hero.png",
    bestseller: p.featured,
    newArrival: p.isNew,
    budgetFriendly: p.tags.includes("budget-friendly"),
    readyToDispatch: p.tags.includes("ready-to-dispatch"),
    description: p.description,
    fabric: p.fabric,
    care: p.care?.length ? p.care.join(" ") : undefined,
    productType,
    options: productType === "simple" ? [] : options,
    colorImages,
    variants,
  };
}

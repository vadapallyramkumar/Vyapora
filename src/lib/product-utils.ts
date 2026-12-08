import type { Product, ProductVariant, VariantOptions } from "@/lib/api/types";

export type {
  Product,
  ProductVariant,
  Category,
  CategoryFilter,
  ProductOptionDef,
  VariantOptions,
} from "@/lib/api/types";

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getFromPrice(product: Product) {
  if (product.variants.length === 0) return 0;
  return Math.min(...product.variants.map((v) => v.price));
}

/** @deprecated Prefer getOptionValues — kept for older call sites */
export function getUniqueSizes(product: Product) {
  return getOptionValues(product, "Size");
}

/** @deprecated Prefer getOptionValues — kept for older call sites */
export function getUniqueColors(product: Product) {
  const colour = getOptionValues(product, "Colour");
  if (colour.length) return colour;
  return getOptionValues(product, "Color");
}

export function getOptionDefs(product: Product) {
  if (product.productType === "simple") return [];
  if (product.options?.length) return product.options;
  // Fallback for older payloads without option defs
  const order: string[] = [];
  const valuesByName = new Map<string, string[]>();
  for (const variant of product.variants) {
    for (const [name, value] of Object.entries(variant.options ?? {})) {
      if (!value) continue;
      if (!valuesByName.has(name)) {
        valuesByName.set(name, []);
        order.push(name);
      }
      const list = valuesByName.get(name)!;
      if (!list.includes(value)) list.push(value);
    }
  }
  return order.map((name) => ({ name, values: valuesByName.get(name) ?? [] }));
}

export function getOptionValues(product: Product, optionName: string) {
  const def = getOptionDefs(product).find((o) => o.name === optionName);
  if (def?.values.length) return def.values;
  return [
    ...new Set(
      product.variants
        .map((v) => v.options?.[optionName] || "")
        .filter(Boolean)
    ),
  ];
}

export function getColorImages(product: Product, color: string) {
  if (!color) return [product.image];
  const images = product.colorImages[color];
  if (images && images.length > 0) return images;
  return [product.image];
}

export function optionsMatch(
  left: VariantOptions | undefined,
  right: VariantOptions
) {
  const a = left ?? {};
  const keys = new Set([...Object.keys(a), ...Object.keys(right)]);
  for (const key of keys) {
    if ((a[key] ?? "") !== (right[key] ?? "")) return false;
  }
  return true;
}

export function findVariantByOptions(
  product: Product,
  selected: VariantOptions
) {
  const defs = getOptionDefs(product);
  if (defs.length === 0) {
    return product.variants[0];
  }
  return product.variants.find((v) => {
    return defs.every((def) => (v.options?.[def.name] ?? "") === (selected[def.name] ?? ""));
  });
}

/** @deprecated Prefer findVariantByOptions */
export function getVariant(
  product: Product,
  size: string,
  color: string
) {
  return findVariantByOptions(product, {
    ...(size ? { Size: size } : {}),
    ...(color ? { Colour: color } : {}),
  });
}

export function formatVariantLabel(variant: ProductVariant) {
  const entries = Object.entries(variant.options ?? {}).filter(
    ([, value]) => value
  );
  if (entries.length) {
    return entries.map(([, value]) => value).join(" · ");
  }
  const legacy = [variant.color, variant.size].filter(Boolean);
  return legacy.length ? legacy.join(" · ") : "Default";
}

export function isColourOption(name: string) {
  const key = name.toLowerCase();
  return key === "colour" || key === "color";
}

export function getSelectedColour(
  product: Product,
  selected: VariantOptions
): string {
  for (const def of getOptionDefs(product)) {
    if (isColourOption(def.name) && selected[def.name]) {
      return selected[def.name]!;
    }
  }
  return "";
}

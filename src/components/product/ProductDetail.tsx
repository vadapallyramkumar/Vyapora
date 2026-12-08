"use client";

import { useMemo, useState } from "react";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchase from "@/components/product/ProductPurchase";
import {
  findVariantByOptions,
  getColorImages,
  getOptionDefs,
  getSelectedColour,
  type Product,
  type VariantOptions,
} from "@/lib/product-utils";

type ProductDetailProps = {
  product: Product;
  categoryName?: string;
};

function initialSelection(product: Product): VariantOptions {
  const defs = getOptionDefs(product);
  if (defs.length === 0) return {};

  const selected: VariantOptions = {};
  for (const def of defs) {
    selected[def.name] = def.values[0] ?? "";
  }

  // Prefer a combination that actually exists
  if (!findVariantByOptions(product, selected)) {
    const first = product.variants[0];
    if (first) {
      for (const def of defs) {
        selected[def.name] = first.options?.[def.name] ?? selected[def.name] ?? "";
      }
    }
  }
  return selected;
}

export default function ProductDetail({
  product,
  categoryName,
}: ProductDetailProps) {
  const [selected, setSelected] = useState<VariantOptions>(() =>
    initialSelection(product)
  );

  const colour = getSelectedColour(product, selected);
  const selectedVariant = useMemo(
    () => findVariantByOptions(product, selected),
    [product, selected]
  );

  const gallery = useMemo(() => {
    if (selectedVariant?.image) return [selectedVariant.image];
    return getColorImages(product, colour);
  }, [product, colour, selectedVariant]);

  function updateOption(name: string, value: string) {
    setSelected((prev) => {
      const next = { ...prev, [name]: value };
      if (findVariantByOptions(product, next)) return next;

      // Keep other selections when possible; otherwise adopt first matching variant
      const match = product.variants.find((v) => v.options?.[name] === value);
      if (!match) return next;
      const repaired = { ...next };
      for (const def of getOptionDefs(product)) {
        repaired[def.name] = match.options?.[def.name] ?? repaired[def.name] ?? "";
      }
      return repaired;
    });
  }

  const skuLabel = selectedVariant?.sku || product.id;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      <ProductGallery
        images={gallery}
        alt={colour ? `${product.name} — ${colour}` : product.name}
      />

      <div>
        {categoryName ? (
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">
            {categoryName}
          </p>
        ) : null}
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-gray-900 md:text-5xl">
          {product.name}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-gray-600">
          {product.description}
        </p>

        <dl className="mt-8 space-y-3 border-t border-line pt-6 text-sm">
          {product.fabric ? (
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 font-semibold text-gray-900">
                Fabric
              </dt>
              <dd className="text-gray-600">{product.fabric}</dd>
            </div>
          ) : null}
          {product.care ? (
            <div className="flex gap-3">
              <dt className="w-24 shrink-0 font-semibold text-gray-900">
                Care
              </dt>
              <dd className="text-gray-600">{product.care}</dd>
            </div>
          ) : null}
          <div className="flex gap-3">
            <dt className="w-24 shrink-0 font-semibold text-gray-900">SKU</dt>
            <dd className="text-gray-600">{skuLabel}</dd>
          </div>
        </dl>

        <ProductPurchase
          product={product}
          selected={selected}
          onOptionChange={updateOption}
        />
      </div>
    </div>
  );
}

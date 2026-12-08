"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  findVariantByOptions,
  formatPrice,
  getOptionDefs,
  isColourOption,
  type Product,
  type VariantOptions,
} from "@/lib/product-utils";
import {
  discountPercentFromPrices,
  shouldShowCompareAt,
} from "@/lib/pricing";
import { toCartItem } from "@/lib/cart";
import { useCart } from "@/components/cart/cart-context";
import { QtyStepper } from "@/components/cart/CartLineItems";
import DeliveryEstimator from "@/components/delivery/DeliveryEstimator";

type ProductPurchaseProps = {
  product: Product;
  selected: VariantOptions;
  onOptionChange: (name: string, value: string) => void;
};

const chipBase =
  "px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40";
const chipIdle =
  "bg-white text-gray-700 ring-1 ring-line hover:text-brand";
const chipActive = "bg-brand text-white";

export default function ProductPurchase({
  product,
  selected,
  onOptionChange,
}: ProductPurchaseProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const optionDefs = getOptionDefs(product);
  const showSizeChart = optionDefs.some((o) => o.name.toLowerCase() === "size");

  const variant = useMemo(
    () => findVariantByOptions(product, selected),
    [product, selected]
  );

  const inStock = (variant?.stock ?? 0) > 0;
  const maxQty = variant?.stock ?? 1;

  function addToBag() {
    if (!variant || !inStock) return;
    addItem(toCartItem(product, variant, qty));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  function buyNow() {
    if (!variant || !inStock) return;
    addItem(toCartItem(product, variant, qty), { open: false });
    router.push("/checkout");
  }

  function isValueAvailable(optionName: string, value: string) {
    const trial = { ...selected, [optionName]: value };
    return Boolean(findVariantByOptions(product, trial));
  }

  return (
    <div className="mt-8 space-y-6">
      <div>
        {variant ? (
          <>
            <p className="text-2xl font-medium text-brand">
              {shouldShowCompareAt(variant.price, variant.compareAt) ? (
                <>
                  <span className="mr-2 text-lg font-normal text-gray-400 line-through">
                    {formatPrice(variant.compareAt)}
                  </span>
                  {formatPrice(variant.price)}
                </>
              ) : (
                formatPrice(variant.price)
              )}
            </p>
            {(() => {
              const discount = discountPercentFromPrices(
                variant.price,
                variant.compareAt
              );
              return discount != null ? (
                <p className="mt-1 text-sm font-medium text-brand">
                  {discount}% off
                </p>
              ) : null;
            })()}
          </>
        ) : (
          <p className="text-sm text-gray-500">
            This combination is not available.
          </p>
        )}
        {variant && !inStock ? (
          <p className="mt-1 text-sm font-medium text-gray-600">Out of stock</p>
        ) : null}
      </div>

      {optionDefs.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-2 text-sm font-semibold text-gray-900">
            {isColourOption(option.name) ? "Colour" : option.name}
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const available = isValueAvailable(option.name, value);
              const active = selected[option.name] === value && available;
              return (
                <button
                  key={value}
                  type="button"
                  disabled={!available}
                  onClick={() => {
                    onOptionChange(option.name, value);
                    setQty(1);
                  }}
                  className={`${chipBase} ${active ? chipActive : chipIdle}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <DeliveryEstimator />

      {inStock && variant ? (
        <div>
          <p className="mb-2 text-sm font-semibold text-gray-900">Quantity</p>
          <QtyStepper
            value={Math.min(qty, maxQty)}
            max={maxQty}
            onChange={setQty}
          />
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {inStock && variant ? (
          <>
            <button
              type="button"
              onClick={addToBag}
              className="inline-flex bg-brand px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              {added ? "Added to bag" : "Add to bag"}
            </button>
            <button
              type="button"
              onClick={buyNow}
              className="inline-flex border border-brand px-8 py-3.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              Buy now
            </button>
          </>
        ) : (
          <span className="inline-flex cursor-not-allowed bg-gray-300 px-8 py-3.5 text-sm font-semibold text-white">
            Out of stock
          </span>
        )}
        {showSizeChart ? (
          <Link
            href="/size-chart"
            className="inline-flex border border-line px-8 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-brand hover:text-brand"
          >
            Size Chart
          </Link>
        ) : null}
      </div>
    </div>
  );
}

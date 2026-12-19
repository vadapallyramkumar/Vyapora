"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import SectionHeading from "@/components/common/SectionHeading";
import CategoryCard, {
  CATEGORY_BADGE_BY_SLUG,
} from "@/components/shop/CategoryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useStoreProfile } from "@/components/store/store-context";
import {
  buildCategoryBreadcrumbs,
  getChildCategories,
  getRootCategories,
  productMatchesCategory,
} from "@/lib/api/catalog";
import { useCategories, useProducts } from "@/hooks/use-catalog";
import { assetPath } from "@/lib/paths";
import type { Category } from "@/lib/api/types";

function ShopCatalogSkeleton() {
  return (
    <>
      <div className="mb-10 space-y-3">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <Skeleton className="aspect-[4/5] w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    </>
  );
}

function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
      {categories.map((category) => (
        <CategoryCard
          key={category.slug}
          href={`/shop?category=${category.slug}`}
          image={category.image}
          label={category.name}
          badge={CATEGORY_BADGE_BY_SLUG[category.slug] ?? category.name}
        />
      ))}
    </div>
  );
}

function CatalogBreadcrumbs({
  trail,
}: {
  trail: Category[];
}) {
  return (
    <nav
      aria-label="Category breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500"
    >
      <Link
        href="/shop"
        className="font-medium text-brand transition hover:text-brand-dark"
      >
        Shop
      </Link>
      {trail.map((crumb, index) => {
        const isLast = index === trail.length - 1;
        return (
          <span key={crumb.id} className="inline-flex items-center gap-2">
            <span aria-hidden>/</span>
            {isLast ? (
              <span className="text-gray-800">{crumb.name}</span>
            ) : (
              <Link
                href={`/shop?category=${crumb.slug}`}
                className="font-medium text-brand transition hover:text-brand-dark"
              >
                {crumb.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export default function ShopCatalog() {
  const profile = useStoreProfile();
  const { data: categories, loading: categoriesLoading } = useCategories();
  const { data: products, loading: productsLoading } = useProducts({
    limit: 100,
  });
  const loading = categoriesLoading || productsLoading;
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category") ?? undefined;
  const sort = searchParams.get("sort") ?? undefined;

  const activeCategory = categories.find((c) => c.slug === categorySlug);
  const isBrowseMode = !categorySlug && sort !== "new";

  const rootCategories = useMemo(
    () => getRootCategories(categories),
    [categories]
  );

  const childCategories = useMemo(() => {
    if (!activeCategory || activeCategory.filter) return [];
    return getChildCategories(categories, activeCategory.id);
  }, [activeCategory, categories]);

  const breadcrumbs = useMemo(() => {
    if (!activeCategory) return [];
    return buildCategoryBreadcrumbs(categories, activeCategory);
  }, [activeCategory, categories]);

  const parentHref = useMemo(() => {
    if (!activeCategory?.parentId) return "/shop";
    const parent = categories.find((c) => c.id === activeCategory.parentId);
    return parent ? `/shop?category=${parent.slug}` : "/shop";
  }, [activeCategory, categories]);

  const items = useMemo(() => {
    let list = products;
    if (sort === "new") {
      list = list.filter((p) => p.newArrival);
    }
    if (activeCategory) {
      list = list.filter((p) =>
        productMatchesCategory(p, activeCategory, categories)
      );
    } else if (categorySlug) {
      list = list.filter((p) => p.category === categorySlug);
    }
    return list;
  }, [products, sort, activeCategory, categorySlug, categories]);

  const title =
    sort === "new"
      ? "New Arrivals"
      : activeCategory
        ? activeCategory.name
        : "All Categories";

  const showSubcategoryGrid = Boolean(
    activeCategory && !activeCategory.filter && childCategories.length > 0
  );

  const shopBannerSrc =
    rootCategories.find((category) => category.image)?.image ||
    products.find((product) => product.image)?.image ||
    "";

  if (loading) {
    return <ShopCatalogSkeleton />;
  }

  if (isBrowseMode && rootCategories.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-600">No collections available right now.</p>
      </div>
    );
  }

  return (
    <>
      <SectionHeading
        align="left"
        title={title}
        subtitle={activeCategory?.description || profile.shopSubtitle}
      />

      {isBrowseMode ? (
        <>
          <CategoryGrid categories={rootCategories} />

          {products.length > 0 ? (
            <div className="mt-16 overflow-hidden bg-blush">
              <div className={`grid ${shopBannerSrc ? "md:grid-cols-2" : ""}`}>
                {shopBannerSrc ? (
                  <div className="relative min-h-[240px] md:min-h-[320px]">
                    <Image
                      src={assetPath(shopBannerSrc)}
                      alt={`${profile.name} collection`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ) : null}
                <div className="flex flex-col justify-center px-8 py-10 md:px-12">
                  <h2 className="font-[family-name:var(--font-display)] text-3xl text-gray-900">
                    {profile.shopHelpTitle}
                  </h2>
                  {profile.shopHelpBody ? (
                    <p className="mt-3 text-gray-600">{profile.shopHelpBody}</p>
                  ) : null}
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex w-fit bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
                  >
                    {profile.shopHelpCta}
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <>
          {activeCategory ? (
            <CatalogBreadcrumbs trail={breadcrumbs} />
          ) : null}

          <Link
            href={parentHref}
            className="mb-8 inline-flex text-sm font-semibold text-brand transition hover:text-brand-dark"
          >
            ← {activeCategory?.parentId ? "Back" : "All categories"}
          </Link>

          {showSubcategoryGrid ? (
            <div className="mb-12">
              <h2 className="mb-5 text-lg font-semibold text-gray-900">
                Shop by type
              </h2>
              <CategoryGrid categories={childCategories} />
            </div>
          ) : null}

          {items.length === 0 && !showSubcategoryGrid ? (
            <div className="py-20 text-center">
              <p className="text-gray-600">No products in this collection yet.</p>
              <Link
                href="/shop"
                className="mt-4 inline-block font-semibold text-brand"
              >
                All categories
              </Link>
            </div>
          ) : items.length > 0 ? (
            <>
              {showSubcategoryGrid ? (
                <h2 className="mb-5 text-lg font-semibold text-gray-900">
                  All products
                </h2>
              ) : null}
              <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : null}
        </>
      )}
    </>
  );
}

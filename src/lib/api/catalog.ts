import { apiGet } from "./base";
import { mapCategory, mapProduct } from "./map";
import type { ApiCategory, ApiProduct, Category, Product } from "./types";

type ListMeta = { page: number; limit: number; total: number };

export async function listCategories(): Promise<Category[]> {
  const json = await apiGet<{ data: ApiCategory[] }>("/categories");
  if (json?.data?.length) return json.data.map(mapCategory);
  return [];
}

export async function getCategory(slug: string): Promise<Category | undefined> {
  const cats = await listCategories();
  return cats.find((c) => c.slug === slug);
}

export async function listProducts(params?: {
  category?: string;
  featured?: boolean;
  isNew?: boolean;
  tag?: string;
  q?: string;
  page?: number;
  limit?: number;
}): Promise<{ data: Product[]; meta: ListMeta }> {
  const sp = new URLSearchParams();
  if (params?.category) sp.set("category", params.category);
  if (params?.featured != null) sp.set("featured", String(params.featured));
  if (params?.isNew != null) sp.set("isNew", String(params.isNew));
  if (params?.tag) sp.set("tag", params.tag);
  if (params?.q) sp.set("q", params.q);
  if (params?.page) sp.set("page", String(params.page));
  sp.set("limit", String(params?.limit ?? 100));

  const json = await apiGet<{ data: ApiProduct[]; meta: ListMeta }>(
    `/products?${sp.toString()}`
  );
  if (json?.data) {
    return { data: json.data.map(mapProduct), meta: json.meta };
  }

  return {
    data: [],
    meta: { page: 1, limit: params?.limit ?? 100, total: 0 },
  };
}

export async function getProduct(slug: string): Promise<Product | null> {
  const json = await apiGet<{ data: ApiProduct }>(
    `/products/${encodeURIComponent(slug)}`
  );
  if (json?.data) return mapProduct(json.data);
  return null;
}

export async function getBestsellers(limit = 8): Promise<Product[]> {
  const { data } = await listProducts({ featured: true, limit });
  return data.slice(0, limit);
}

export async function getNewArrivals(limit = 20): Promise<Product[]> {
  const { data } = await listProducts({ isNew: true, limit });
  return data.slice(0, limit);
}

export async function getProductsByCategory(
  category?: string
): Promise<Product[]> {
  const { data } = await listProducts({ category, limit: 100 });
  return data;
}

export async function getRelatedProducts(
  slug: string,
  limit = 4
): Promise<Product[]> {
  const product = await getProduct(slug);
  if (!product) {
    const { data } = await listProducts({ limit });
    return data.slice(0, limit);
  }
  const { data } = await listProducts({
    category: product.category,
    limit: limit + 5,
  });
  return data.filter((p) => p.slug !== slug).slice(0, limit);
}

/** Collect descendant category ids under `rootId` (not including root). */
export function collectDescendantIds(
  categories: Category[],
  rootId: string
): string[] {
  const byParent = new Map<string | null | undefined, Category[]>();
  for (const category of categories) {
    const key = category.parentId ?? null;
    const list = byParent.get(key) ?? [];
    list.push(category);
    byParent.set(key, list);
  }

  const result: string[] = [];
  const stack = [...(byParent.get(rootId) ?? [])];
  while (stack.length) {
    const next = stack.pop()!;
    result.push(next.id);
    const children = byParent.get(next.id);
    if (children?.length) stack.push(...children);
  }
  return result;
}

export function getChildCategories(
  categories: Category[],
  parentId: string
): Category[] {
  return categories
    .filter((c) => (c.parentId ?? null) === parentId)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getRootCategories(categories: Category[]): Category[] {
  return categories.filter((c) => !c.parentId);
}

export function buildCategoryBreadcrumbs(
  categories: Category[],
  category: Category
): Category[] {
  const byId = new Map(categories.map((c) => [c.id, c]));
  const trail: Category[] = [category];
  let current: Category | undefined = category;
  const seen = new Set<string>([category.id]);

  while (current?.parentId) {
    const parent = byId.get(current.parentId);
    if (!parent || seen.has(parent.id)) break;
    trail.unshift(parent);
    seen.add(parent.id);
    current = parent;
  }
  return trail;
}

export function productMatchesCategory(
  product: Product,
  category: Category,
  allCategories: Category[] = []
) {
  if (category.filter === "budgetFriendly")
    return Boolean(product.budgetFriendly);
  if (category.filter === "readyToDispatch")
    return Boolean(product.readyToDispatch);
  if (category.filter === "bestseller") return Boolean(product.bestseller);

  const descendants = collectDescendantIds(allCategories, category.id);
  const matchIds = new Set<string>([category.id, category.slug, ...descendants]);
  for (const descendantId of descendants) {
    const child = allCategories.find((c) => c.id === descendantId);
    if (child) matchIds.add(child.slug);
  }

  return matchIds.has(product.category);
}

export { API_BASE } from "./base";

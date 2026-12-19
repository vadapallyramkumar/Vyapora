export type StoreProfile = {
  logoUrl: string;
  name: string;
  subtitle: string;
  footerLine: string;
  browserTitle: string;
  collectionsTitle: string;
  collectionsSubtitle: string;
  collectionsCta: string;
  bestSellersTitle: string;
  bestSellersSubtitle: string;
  bestSellersCta: string;
  instagramTitle: string;
  instagramSubtitle: string;
  instagramCta: string;
  questionTitle: string;
  questionBody: string;
  questionCta: string;
  shopSubtitle: string;
  shopHelpTitle: string;
  shopHelpBody: string;
  shopHelpCta: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
  whatsappGreeting: string;
  brandColor: string;
  brandColorDark: string;
  backgroundColor: string;
  accentColor: string;
  accentSoftColor: string;
  borderColor: string;
  inkColor: string;
};

export const STORE_PROFILE_CACHE_KEY = "vyapora.storeProfile.v1";

export const defaultStoreProfile: StoreProfile = {
  logoUrl:
    "https://res.cloudinary.com/vl93urit/image/upload/v1796576126/babypleates/products/oa921gfkaqf7h0lmmtns.png",
  name: "Vyapora",
  subtitle: "Your World of Shopping",
  footerLine: "Discover more. Shop better. Live better.",
  browserTitle: "Everyday Shopping, Made Simple",
  collectionsTitle: "Shop by Category",
  collectionsSubtitle:
    "Explore a wide range of products, thoughtfully brought together for your everyday needs.",
  collectionsCta: "Explore All Categories",
  bestSellersTitle: "Trending & Best Sellers",
  bestSellersSubtitle:
    "Discover customer favourites and products everyone is loving right now.",
  bestSellersCta: "Shop Best Sellers",
  instagramTitle: "Follow Our Journey",
  instagramSubtitle:
    "Discover the latest arrivals, shopping inspiration, and updates from Vyapora.",
  instagramCta: "Follow Us on Instagram",
  questionTitle: "We're Here to Help!",
  questionBody:
    "Have a question about a product, order, or delivery? Get in touch with our team. We're happy to help.",
  questionCta: "Contact Us",
  shopSubtitle:
    "Explore our complete range of products across fashion, beauty, lifestyle, accessories, and more.",
  shopHelpTitle: "Need Help Finding Something?",
  shopHelpBody:
    "Looking for a specific product or need assistance with your order? Our team is always happy to help you find what you're looking for.",
  shopHelpCta: "Contact Us",
  whatsappNumber: "919121581387",
  whatsappDisplay: "+91 91215 81387",
  instagramHandle: "@Vyapora",
  instagramUrl: "https://www.instagram.com/Vyapora",
  email: "hello@vyapora.com",
  whatsappGreeting: "Hello Vyapora!",
  brandColor: "#176B63",
  brandColorDark: "#10564F",
  backgroundColor: "#FFFCF7",
  accentColor: "#F2F0E8",
  accentSoftColor: "#EAE6DC",
  borderColor: "#DEDAD0",
  inkColor: "#292D2C",
};

const STORE_COLOR_VARS = {
  brandColor: "--color-brand",
  brandColorDark: "--color-brand-dark",
  backgroundColor: "--color-cream",
  accentColor: "--color-blush",
  accentSoftColor: "--color-blush-soft",
  borderColor: "--color-line",
  inkColor: "--color-ink",
} as const;

function themeColor(profile: StoreProfile, key: keyof typeof STORE_COLOR_VARS) {
  const value = profile[key];
  return /^#[0-9A-Fa-f]{6}$/.test(value) ? value : defaultStoreProfile[key];
}

/** CSS variables for the storefront palette returned by GET /store. */
export function storeThemeCss(profile: StoreProfile): string {
  const declarations = (
    Object.keys(STORE_COLOR_VARS) as (keyof typeof STORE_COLOR_VARS)[]
  )
    .map((key) => `${STORE_COLOR_VARS[key]}:${themeColor(profile, key)}`)
    .join(";");
  return `:root{${declarations}}`;
}

export function applyStoreColors(profile: StoreProfile) {
  const root = document.documentElement;
  (Object.keys(STORE_COLOR_VARS) as (keyof typeof STORE_COLOR_VARS)[]).forEach(
    (key) => {
      root.style.setProperty(STORE_COLOR_VARS[key], themeColor(profile, key));
    }
  );
}

export function storeLogoSrc(profile: StoreProfile): string {
  return profile.logoUrl.trim();
}

export function readCachedStoreProfile(): StoreProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORE_PROFILE_CACHE_KEY);
    if (!raw) return null;
    return mergeStoreProfile(JSON.parse(raw) as Partial<StoreProfile>);
  } catch {
    return null;
  }
}

export function writeCachedStoreProfile(profile: StoreProfile) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORE_PROFILE_CACHE_KEY,
      JSON.stringify(profile)
    );
  } catch {
    // Ignore quota or private-mode failures.
  }
}

export function joinGreeting(greeting: string, rest: string): string {
  const prefix = greeting.trim();
  const body = rest.trim();
  if (!prefix) return body;
  if (!body) return prefix;
  return `${prefix} ${body}`;
}

export function whatsappLink(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function mergeStoreProfile(
  value: Partial<StoreProfile> | null | undefined
): StoreProfile {
  const next: StoreProfile = { ...defaultStoreProfile };
  if (!value) return next;

  (Object.keys(defaultStoreProfile) as (keyof StoreProfile)[]).forEach((key) => {
    const entry = value[key];
    if (typeof entry === "string") next[key] = entry;
  });

  return next;
}

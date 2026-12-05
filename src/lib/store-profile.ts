import { assetPath } from "@/lib/paths";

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
};

export const defaultStoreProfile: StoreProfile = {
  logoUrl: "",
  name: "Baby Pleats",
  subtitle:
    "Beautiful handmade kids' ethnic wear crafted with love for every special occasion.",
  footerLine: "Handmade ethnic wear for little ones.",
  browserTitle: "Handmade Kids Ethnic Wear",
  collectionsTitle: "Browse Our Collections",
  collectionsSubtitle:
    "Explore handcrafted ethnic styles for every little celebration.",
  collectionsCta: "View All",
  bestSellersTitle: "Best Sellers",
  bestSellersSubtitle:
    "Our most-loved outfits — the ones families come back for.",
  bestSellersCta: "View All Best Sellers",
  instagramTitle: "Follow Us on Instagram",
  instagramSubtitle: "Everyday moments and new drops at @babypleats",
  instagramCta: "Visit Instagram",
  questionTitle: "Have a Question?",
  questionBody:
    "For custom outfits, bulk orders, or sizing help — message us on WhatsApp. We're happy to guide you.",
  questionCta: "Message on WhatsApp",
  shopSubtitle: "Handmade ethnic wear crafted for comfort and celebration.",
  shopHelpTitle: "Need help choosing?",
  shopHelpBody:
    "Tell us the occasion and age — we'll help you pick the right outfit.",
  shopHelpCta: "Get in touch",
  whatsappNumber: "919121581387",
  whatsappDisplay: "+91 91215 81387",
  instagramHandle: "@babypleats",
  instagramUrl: "https://www.instagram.com/babypleats",
  email: "hello@babypleats.com",
  whatsappGreeting: "Hi Baby Pleats!",
};

export function storeLogoSrc(profile: StoreProfile): string {
  const logo = profile.logoUrl.trim();
  return logo || assetPath("/Logo.jpg");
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

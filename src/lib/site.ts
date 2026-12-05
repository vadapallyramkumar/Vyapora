import { defaultStoreProfile, whatsappLink } from "@/lib/store-profile";

/** Shipping amounts stay fixed here. Brand and contact copy live in the store profile. */
export const siteConfig = {
  name: defaultStoreProfile.name,
  description: defaultStoreProfile.subtitle,
  whatsapp: {
    number: defaultStoreProfile.whatsappNumber,
    display: defaultStoreProfile.whatsappDisplay,
  },
  instagram: {
    handle: defaultStoreProfile.instagramHandle,
    url: defaultStoreProfile.instagramUrl,
  },
  email: defaultStoreProfile.email,
  freeShippingThreshold: 999,
  shippingFee: 99,
} as const;

export function whatsappUrl(message?: string) {
  return whatsappLink(siteConfig.whatsapp.number, message);
}

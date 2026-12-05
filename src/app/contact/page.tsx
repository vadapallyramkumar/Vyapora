import type { Metadata } from "next";
import Container from "@/components/layout/Container";
import {
  StoreEmailLink,
  StoreInstagramLink,
  StoreWhatsAppAnchor,
  StoreWhatsAppDisplay,
} from "@/components/store/StoreBits";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Baby Pleats on WhatsApp, Instagram, or email.",
};

export default function ContactPage() {
  return (
    <main className="pb-20 pt-10 md:pt-14">
      <Container className="max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-4xl text-gray-900 md:text-5xl">
          Contact Us
        </h1>
        <p className="mt-4 text-base leading-relaxed text-gray-600">
          For custom requests, bulk purchases, or sizing help — WhatsApp is the
          fastest way to reach us. Ready-to-wear orders can be placed in the
          shop and paid at checkout.
        </p>

        <div className="mt-10 space-y-6 border-t border-[#E8D0DA] pt-10">
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-gray-900 uppercase">
              WhatsApp
            </h2>
            <StoreWhatsAppAnchor
              rest="I'd like to get in touch."
              className="mt-2 inline-block text-lg text-[#A02C68] hover:underline"
            >
              <StoreWhatsAppDisplay />
            </StoreWhatsAppAnchor>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-gray-900 uppercase">
              Instagram
            </h2>
            <StoreInstagramLink className="mt-2 inline-block text-lg text-[#A02C68] hover:underline" />
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-gray-900 uppercase">
              Email
            </h2>
            <StoreEmailLink className="mt-2 inline-block text-lg text-[#A02C68] hover:underline" />
          </div>
        </div>

        <StoreWhatsAppAnchor
          rest="I have a question / need help with an order."
          className="mt-12 inline-flex bg-[#A02C68] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#8B235A]"
        >
          Message on WhatsApp
        </StoreWhatsAppAnchor>
      </Container>
    </main>
  );
}

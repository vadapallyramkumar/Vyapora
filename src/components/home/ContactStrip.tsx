"use client";

import Container from "@/components/layout/Container";
import { useStoreProfile } from "@/components/store/store-context";
import { joinGreeting, whatsappLink } from "@/lib/store-profile";

export default function ContactStrip() {
  const profile = useStoreProfile();
  const href = whatsappLink(
    profile.whatsappNumber,
    joinGreeting(
      profile.whatsappGreeting,
      "I have a question about your outfits."
    )
  );

  return (
    <section className="bg-[#A02C68] py-14 text-white md:py-16">
      <Container className="flex flex-col items-center text-center">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl">
          {profile.questionTitle}
        </h2>
        {profile.questionBody ? (
          <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85">
            {profile.questionBody}
          </p>
        ) : null}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex bg-white px-8 py-3.5 text-sm font-semibold text-[#A02C68] transition hover:bg-[#FFF8F5]"
        >
          {profile.questionCta}
        </a>
        <p className="mt-4 text-sm text-white/75">
          {profile.whatsappDisplay} · {profile.instagramHandle}
        </p>
      </Container>
    </section>
  );
}

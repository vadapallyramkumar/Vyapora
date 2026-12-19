"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useStoreProfile } from "@/components/store/store-context";
import {
  joinGreeting,
  storeLogoSrc,
  whatsappLink,
} from "@/lib/store-profile";

export function StoreName() {
  const profile = useStoreProfile();
  return <>{profile.name}</>;
}

export function StoreLogo({
  size,
  className,
  priority,
}: {
  size: number;
  className?: string;
  priority?: boolean;
}) {
  const profile = useStoreProfile();
  const src = storeLogoSrc(profile);
  if (!src) {
    return (
      <span
        aria-label={profile.name}
        className={`inline-flex items-center justify-center bg-brand text-sm font-semibold text-white ${className ?? ""}`}
        style={{ width: size, height: size }}
      >
        {profile.name.trim().charAt(0).toUpperCase() || "V"}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={profile.name}
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}

export function StoreEmailLink({ className }: { className?: string }) {
  const profile = useStoreProfile();
  return (
    <a href={`mailto:${profile.email}`} className={className}>
      {profile.email}
    </a>
  );
}

export function StoreWhatsAppDisplay() {
  const profile = useStoreProfile();
  return <>{profile.whatsappDisplay}</>;
}

export function StoreInstagramHandle() {
  const profile = useStoreProfile();
  return <>{profile.instagramHandle}</>;
}

export function StoreInstagramLink({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  const profile = useStoreProfile();
  return (
    <a
      href={profile.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children ?? profile.instagramHandle}
    </a>
  );
}

export function StoreWhatsAppAnchor({
  rest,
  className,
  children,
}: {
  /** Text after the greeting, without the greeting itself. */
  rest?: string;
  className?: string;
  children: ReactNode;
}) {
  const profile = useStoreProfile();
  const message = rest
    ? joinGreeting(profile.whatsappGreeting, rest)
    : undefined;
  return (
    <a
      href={whatsappLink(profile.whatsappNumber, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

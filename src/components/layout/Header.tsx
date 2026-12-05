"use client";

import Link from "next/link";
import { Search } from "lucide-react";

import AnnouncementBar from "./AnnouncementBar";
import Container from "./Container";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import CartButton from "@/components/cart/CartButton";
import { StoreLogo } from "@/components/store/StoreBits";
import { useStoreProfile } from "@/components/store/store-context";

export default function Header() {
  const profile = useStoreProfile();

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/95 backdrop-blur">
        <Container>
          <div className="flex h-20 items-center justify-between">
            <div className="lg:hidden">
              <MobileMenu />
            </div>

            <Link href="/" className="flex items-center gap-2">
              <StoreLogo
                size={64}
                priority
                className="rounded-full object-cover"
              />
              <span className="hidden font-[family-name:var(--font-display)] text-xl text-brand sm:inline">
                {profile.name}
              </span>
            </Link>

            <Navbar />

            <div className="flex items-center gap-4 sm:gap-5">
              <Link
                href="/shop"
                aria-label="Search shop"
                className="text-gray-700 transition hover:text-brand"
              >
                <Search size={20} />
              </Link>
              <CartButton />
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}

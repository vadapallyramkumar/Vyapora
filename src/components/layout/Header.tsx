"use client";

import Link from "next/link";
import { Search } from "lucide-react";

import AnnouncementBar from "./AnnouncementBar";
import Container from "./Container";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import CartButton from "@/components/cart/CartButton";
import { StoreLogo } from "@/components/store/StoreBits";

export default function Header() {
  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/95 backdrop-blur">
        <Container>
          <div className="flex h-[5.5rem] items-center justify-between sm:h-24">
            <div className="lg:hidden">
              <MobileMenu />
            </div>

            <Link href="/" className="flex items-center">
              <StoreLogo
                size={192}
                priority
                className="h-16 w-auto object-contain sm:h-20"
              />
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

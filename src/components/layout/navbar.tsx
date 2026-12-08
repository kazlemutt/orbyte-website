"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = siteConfig.navigation;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-200",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-background/80 backdrop-blur-md"
      )}
      role="banner"
    >
      <nav className="container h-full flex items-center justify-between" aria-label="Navigasi utama">
        <Link
          href="/"
          className="flex items-center gap-2 focus-ring rounded-md"
          aria-label={`${siteConfig.name} - Beranda`}
        >
          <Image
            src="/brand/orbyte-logo.png"
            alt={`Logo ${siteConfig.name}`}
            width={1872}
            height={536}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors focus-ring rounded-md px-2 py-1 relative"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 origin-center transition-transform duration-200 group-hover:scale-x-100" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/pesan"
            className="btn-primary text-sm"
          >
            Mulai Proyek
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-foreground/80 hover:bg-muted focus-ring"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-border bg-background animate-slide-down"
          role="navigation"
          aria-label="Menu mobile"
        >
          <div className="container py-4 space-y-3">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-3 py-2 rounded-lg text-base font-medium text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/pesan"
              className="btn-primary w-full mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Mulai Proyek
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
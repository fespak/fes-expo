"use client";
import { useState, useEffect } from "react";
import Button from "./Button";
import { FaPhoneAlt } from "react-icons/fa";
import { expoEvent, expoSchedule, contactInfo } from "@/data/expoData";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Schedule", href: "#schedule" },
  { name: "Why Attend", href: "#why-attend" },
  { name: "Fee Waiver", href: "#offers" },
  { name: "Tips", href: "#tips" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pt-3">
      <div
        className={`mx-auto max-w-7xl rounded-2xl border backdrop-blur-md transition-all duration-300 ${
          isScrolled || isMobileMenuOpen
            ? "bg-white/95 border-mist shadow-xl shadow-ink/10"
            : "bg-white/85 border-white/40 shadow-lg shadow-ink/20"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-3 sm:px-5 py-2.5">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 shrink-0">
            <img
              src="/images/logo.png"
              alt="FES Higher Education Consultants"
              width={1000}
              height={407}
              className="h-9 sm:h-10 w-auto"
            />
            <span className="hidden sm:block leading-tight border-l border-mist pl-3">
              <span className="block font-display italic font-black uppercase text-ink text-sm tracking-tight">
                In-House Expo 2026
              </span>
              <span className="block text-xs text-royal font-semibold">
                15–22 Dec · {expoSchedule.length} cities
              </span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="whitespace-nowrap rounded-full px-3 xl:px-3.5 py-2 text-sm font-semibold text-ink/70 hover:text-royal hover:bg-ice transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Helpline & CTA */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={`tel:${contactInfo.phoneIntl}`}
              className="hidden md:flex lg:hidden xl:flex items-center gap-2 whitespace-nowrap text-ink/80 hover:text-royal text-sm font-semibold transition-colors"
            >
              <FaPhoneAlt className="text-royal text-xs" />
              <span>{contactInfo.phoneDisplay}</span>
            </a>
            <Button variant="royal" size="sm" href={expoEvent.registrationPath} className="whitespace-nowrap text-xs sm:text-sm">
              Register Free
            </Button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden grid place-items-center size-10 -mr-1 rounded-full text-ink hover:bg-ice transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
            >
              <span className="relative block w-5 h-3.5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition-all ${isMobileMenuOpen ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-3 h-0.5 w-5 rounded bg-current transition-all ${isMobileMenuOpen ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="lg:hidden border-t border-mist px-3 sm:px-5 pb-4 pt-2">
            <div className="grid gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 font-semibold text-ink/80 hover:text-royal hover:bg-ice text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <a
              href={`tel:${contactInfo.phoneIntl}`}
              className="mt-2 flex items-center gap-2 rounded-xl bg-ice px-3 py-2.5 text-sm font-bold text-ink"
            >
              <FaPhoneAlt className="text-royal text-xs" /> Helpline: {contactInfo.phoneDisplay}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

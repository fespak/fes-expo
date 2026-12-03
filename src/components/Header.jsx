"use client";
import { useState, useEffect } from "react";
import Button from "./Button";
import { FaPhoneAlt } from "react-icons/fa";
import { expoEvent } from "@/data/expoData";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Schedule", href: "#schedule" },
    { name: "Why Attend", href: "#why-attend" },
    { name: "Fee Waiver", href: "#offers" },
    { name: "Tips", href: "#tips" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#021a0e]/95 backdrop-blur-md border-white/10 py-3 shadow-2xl"
            : "bg-[#021a0e]/80 backdrop-blur-sm border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3">
              <div className="w-24 sm:w-28 h-12 flex items-center justify-center overflow-hidden bg-white rounded-lg p-1.5 shadow">
                <img 
                  src="/images/logo.png" 
                  alt="FES Higher Education Consultants" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:block leading-tight border-l border-white/15 pl-3">
                <p className="font-extrabold text-white text-sm tracking-wide uppercase">In-House Expo 26</p>
                <p className="text-xs text-[#9be600] font-medium">We Engineer Your Future</p>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-white/80 hover:text-[#9be600] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Helpline & CTA */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href="tel:03418454888"
                className="flex items-center gap-2 text-white/80 hover:text-[#9be600] text-sm font-semibold transition-colors"
              >
                <FaPhoneAlt className="text-[#9be600] text-xs" />
                <span>0341-8454888</span>
              </a>
              <Button variant="primary" size="sm" href={expoEvent.registrationPath}>
                Register Free
              </Button>
            </div>

            {/* Mobile Hamburger */}
            <div className="flex items-center gap-3 sm:hidden">
              <Button variant="primary" size="sm" href={expoEvent.registrationPath} className="text-xs py-1.5 px-3">
                Register
              </Button>
              <button
                className="p-1.5 text-white/90 hover:text-[#9be600]"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? "rotate-45 translate-y-2 bg-[#9be600]" : ""}`} />
                <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${isMobileMenuOpen ? "opacity-0" : ""}`} />
                <div className={`w-6 h-0.5 bg-white transition-all ${isMobileMenuOpen ? "-rotate-45 -translate-y-2 bg-[#9be600]" : ""}`} />
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-3 pb-4 pt-3 border-t border-white/10">
              <div className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-medium text-white/80 hover:text-[#9be600] py-1 text-sm"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <a href="tel:03418454888" className="text-xs font-bold text-white flex items-center gap-1.5">
                    <FaPhoneAlt className="text-[#9be600]" /> 0341-8454888
                  </a>
                  <Button variant="primary" size="sm" href={expoEvent.registrationPath}>
                    Register Free
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

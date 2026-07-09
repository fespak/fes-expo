"use client";
import { useState, useEffect } from "react";
import Button from "./Button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Schedule", href: "#schedule" },
    { name: "Why Attend", href: "#why-attend" },
    { name: "IELTS", href: "#ielts-masterclass" },
    { name: "Tips", href: "#tips" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-1"
          : "bg-transparent py-1"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center">
            <div className="w-30 h-20 flex items-center justify-center overflow-hidden">
              <img 
                src="/images/logo.png" 
                alt="FES Higher Education Consultants" 
                className="w-full h-full object-contain"
              />
            </div>
         
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-[#9bc65d] ${
                  isScrolled ? "text-[#1a1a2e]" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" size="sm" href="/register/study-work-around-the-globe">
              Register Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? "bg-[#1a1a2e]" : "bg-white"} ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${isScrolled ? "bg-[#1a1a2e]" : "bg-white"} ${isMobileMenuOpen ? "opacity-0" : ""}`} />
            <div className={`w-6 h-0.5 transition-all ${isScrolled ? "bg-[#1a1a2e]" : "bg-white"} ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/20 pt-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-medium transition-colors hover:text-[#9bc65d] ${
                    isScrolled ? "text-[#1a1a2e]" : "text-white"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <Button variant="primary" size="sm" href="/register/study-work-around-the-globe">
                Register Now
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function RegisterHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`register-header ${isScrolled ? 'register-header-scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <div className="logo-container">
              <img 
                src="/images/logo.png" 
                alt="FES Higher Education Consultants" 
                className="logo-image"
              />
            </div>
          </Link>

          {/* Back to Home Button */}
          <Link href="/" className="back-link">
            <FiArrowLeft className="back-icon" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

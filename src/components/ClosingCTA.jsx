"use client";
import { expoEvent, expoSchedule, closingContent } from "@/data/expoData";
import Button from "./Button";
import { FaPhoneAlt, FaGlobe } from "react-icons/fa";

export default function ClosingCTA() {
  return (
    <section id="register" className="section-padding bg-[#021a0e] bg-gradient-to-b from-[#021a0e] via-[#042816] to-[#01140a] text-white border-b border-white/5">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6">
        <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
          Free Registration
        </span>

        {/* Title */}
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 tracking-tight">
          {closingContent.title}
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-xl font-bold text-[#facc15] mb-5">
          {closingContent.subtitle}
        </p>

        {/* Description */}
        <p className="text-base sm:text-lg text-white/85 mb-10 leading-relaxed max-w-2xl mx-auto">
          {closingContent.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <Button 
            variant="primary" 
            size="lg" 
            href={expoEvent.registrationPath}
            className="w-full sm:w-auto px-8 py-3.5 shadow-xl shadow-[#9be600]/25 text-base sm:text-lg"
          >
            Register Now — It&apos;s Free!
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            href="#schedule"
            className="w-full sm:w-auto px-8 py-3.5 text-base sm:text-lg"
          >
            View All {expoSchedule.length} Cities Schedule
          </Button>
        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
          <a href="tel:03418454888" className="flex items-center gap-2 hover:text-[#9be600] transition-colors font-medium">
            <FaPhoneAlt className="text-[#9be600] text-xs" /> Helpline: 0341-8454888
          </a>
          <span className="text-white/20 hidden sm:inline">•</span>
          <a href="https://www.fespak.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#9be600] transition-colors font-medium">
            <FaGlobe className="text-[#9be600] text-xs" /> www.fespak.com
          </a>
        </div>
      </div>
    </section>
  );
}

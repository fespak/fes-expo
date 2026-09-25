"use client";
import { aboutContent } from "@/data/expoData";
import { FaGlobe, FaUniversity, FaGift } from "react-icons/fa";
import Flag from "react-world-flags";

const keyCountries = [
  { name: "United Kingdom", code: "GB" },
  { name: "Australia", code: "AU" },
  { name: "United States", code: "US" },
  { name: "Canada", code: "CA" },
  { name: "Germany", code: "DE" },
  { name: "Ireland", code: "IE" },
  { name: "Malaysia", code: "MY" },
  { name: "Türkiye", code: "TR" },
  { name: "UAE / Dubai", code: "AE" },
  { name: "China", code: "CN" },
  { name: "New Zealand", code: "NZ" },
  { name: "Singapore", code: "SG" },
];

export default function About() {
  return (
    <section className="section-padding bg-[#021a0e] text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story */}
          <div className="lg:col-span-7">
            <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
              About The Event
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
              Empowering Students Towards <span className="text-[#9be600]">Global Education</span>
            </h2>

            <p className="text-[#facc15] font-bold text-lg mb-6">
              {aboutContent.tagline}
            </p>

            <div className="space-y-4 mb-8 text-white/85 text-base sm:text-lg leading-relaxed">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Value Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#032113] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#9be600]/15 flex items-center justify-center text-[#9be600] text-xl shrink-0">
                  <FaUniversity />
                </div>
                <div>
                  <p className="font-extrabold text-white text-lg">250+ Universities</p>
                  <p className="text-xs text-white/60">Global Academic Partners</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#032113] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#facc15]/15 flex items-center justify-center text-[#facc15] text-xl shrink-0">
                  <FaGift />
                </div>
                <div>
                  <p className="font-extrabold text-white text-lg">100% Fee Waiver</p>
                  <p className="text-xs text-white/60">Application Processing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Country Grid */}
          <div className="lg:col-span-5">
            <div className="bg-[#032113] border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white">Study Destinations</h3>
                  <p className="text-xs text-white/60">Meet representatives from:</p>
                </div>
                <FaGlobe className="text-[#9be600] text-2xl" />
              </div>

              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {keyCountries.map((dest) => (
                  <div
                    key={dest.name}
                    className="flex items-center gap-2.5 p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors"
                  >
                    <Flag code={dest.code} className="w-5 h-4 rounded-xs object-cover shrink-0" />
                    <span className="text-xs font-semibold text-white/90 truncate">{dest.name}</span>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-[#021a0e] border border-[#9be600]/30 text-center">
                <p className="text-xs text-white/70">Need scholarship assessment?</p>
                <p className="text-xs sm:text-sm font-bold text-[#9be600]">One-on-one evaluations available in all 8 cities!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

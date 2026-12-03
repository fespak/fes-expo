"use client";
import Button from "./Button";
import { expoEvent, expoSchedule, heroContent, studyDestinations, expoStats } from "@/data/expoData";
import Flag from "react-world-flags";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#021a0e] bg-gradient-to-b from-[#021a0e] via-[#042b18] to-[#021a0e] pt-28 sm:pt-36 pb-16 lg:pb-24 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading & Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Context Line */}
            <div className="mb-3 text-[#9be600] font-bold text-sm sm:text-base tracking-wider uppercase">
              {heroContent.dateRangeText}
            </div>

            {/* Main Headline styled like the official poster */}
            <div className="mb-2">
              <span className="block font-cursive text-3xl sm:text-5xl lg:text-6xl text-white tracking-wide">
                FES In-House
              </span>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
                EXPO <span className="text-[#9be600]">26</span>
              </h1>
            </div>

            {/* Official Tagline */}
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#facc15] mb-5">
              We Engineer Your Future
            </p>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/90 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Pakistan&apos;s premier higher education expo by <strong>FES Higher Education Consultants</strong> (23 Years of Excellence). Meet official delegates from 250+ top global universities, get <strong>100% off application processing fees</strong>, and secure direct spot assessments.
            </p>

            {/* Highlight Bullets */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-sm text-white/85 mb-8 font-medium">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9be600]" />
                {expoEvent.time}
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9be600]" />
                100% FREE Entry
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9be600]" />
                100% Off Processing Fee
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Button 
                variant="primary" 
                size="lg" 
                href={expoEvent.registrationPath}
                className="text-base sm:text-lg px-8 py-3.5 shadow-xl shadow-[#9be600]/25"
              >
                Register for Free Entry
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                href="#schedule"
                className="text-base sm:text-lg px-8 py-3.5"
              >
                View {expoSchedule.length} Cities Schedule
              </Button>
            </div>

            {/* Study Destinations */}
            <div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2.5">
                Study Destinations:
              </p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {studyDestinations.map((dest) => (
                  <span
                    key={dest.name}
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-2.5 py-1 text-white text-xs font-medium transition-colors"
                  >
                    <Flag code={dest.code} className="w-4 h-3 rounded-xs object-cover" />
                    {dest.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Poster Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md sm:max-w-lg lg:max-w-full">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-[#032113]">
                <img
                  src={expoEvent.image.url}
                  alt={expoEvent.image.alt}
                  width={expoEvent.image.width}
                  height={expoEvent.image.height}
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {expoStats.map((stat, idx) => (
            <div key={idx}>
              <p className="text-3xl sm:text-4xl font-black text-[#9be600] mb-1">
                {stat.value}
              </p>
              <p className="text-white/70 text-xs sm:text-sm font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

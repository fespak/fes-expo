"use client";
import SectionHeading from "./SectionHeading";
import { aboutContent, expoSchedule, studyDestinations } from "@/data/expoData";
import { FaGlobeAmericas, FaUniversity, FaGift, FaAward } from "react-icons/fa";
import Flag from "react-world-flags";

export default function About() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Story */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the expo"
              align="left"
              title={<>Empowering students towards <span className="text-royal">global education</span></>}
            />

            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1.5 text-sm font-bold text-[#8a5a00]">
              <FaAward className="text-gold" aria-hidden /> {aboutContent.tagline}
            </p>

            <div className="mt-6 space-y-4 text-ink/75 text-base sm:text-lg leading-relaxed">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Value Cards */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 rounded-2xl bg-ice p-5 ring-1 ring-mist">
                <div className="grid place-items-center size-12 shrink-0 rounded-xl bg-royal text-white text-xl">
                  <FaUniversity aria-hidden />
                </div>
                <div>
                  <p className="font-display italic font-black text-xl text-ink">250+ Universities</p>
                  <p className="text-sm text-ink/60">Global academic partners</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-ice p-5 ring-1 ring-mist">
                <div className="grid place-items-center size-12 shrink-0 rounded-xl bg-aqua text-ink text-xl">
                  <FaGift aria-hidden />
                </div>
                <div>
                  <p className="font-display italic font-black text-xl text-ink">100% Fee Waiver</p>
                  <p className="text-sm text-ink/60">Application processing</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Destinations */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-ice p-6 sm:p-8 ring-1 ring-mist">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display italic font-black uppercase text-xl text-ink tracking-tight">Study destinations</h3>
                  <p className="mt-1 text-sm text-ink/60">Meet representatives from {studyDestinations.length} top countries</p>
                </div>
                <FaGlobeAmericas className="text-royal text-3xl shrink-0" aria-hidden />
              </div>

              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {studyDestinations.map((dest) => (
                  <li
                    key={dest.name}
                    className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 ring-1 ring-mist"
                  >
                    <Flag code={dest.code} className="w-6 h-4 rounded-[3px] object-cover shrink-0 shadow-sm" aria-hidden />
                    <span className="text-sm font-semibold text-ink/85 truncate">{dest.name}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-royal p-4 text-center text-white">
                <p className="text-sm text-white/75">Need a scholarship assessment?</p>
                <p className="text-sm sm:text-base font-bold">One-on-one evaluations in all {expoSchedule.length} cities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

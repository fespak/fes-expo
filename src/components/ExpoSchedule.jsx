"use client";
import ExpoCard from "./ExpoCard";
import { expoSchedule, contactInfo, branchCoordinates } from "@/data/expoData";
import { FaPhoneAlt, FaMapMarkerAlt, FaExternalLinkAlt } from "react-icons/fa";

export default function ExpoSchedule() {
  return (
    <section id="schedule" className="section-padding bg-[#021a0e] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
            Schedule & Locations
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            8 Cities. One Mission.
          </h2>

          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            The FES Study Abroad Expo 2026 is touring across major education hubs in Pakistan. 
            All sessions are held from <strong>11:00 AM – 5:00 PM</strong> with <strong>100% Free Entry</strong>.
          </p>
        </div>

        {/* Expo Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expoSchedule.map((expo) => (
            <ExpoCard
              key={expo.id}
              city={expo.city}
              location={expo.location}
              date={expo.date}
              datesList={expo.datesList}
              time={expo.time}
              mapUrl={expo.mapUrl}
            />
          ))}
        </div>

        {/* All Branches Google Maps Quick Links */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#032113] border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-bold text-[#9be600] uppercase tracking-wider block mb-1">
                FES Branches Across Pakistan
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Find Your Branch on Google Maps
              </h3>
            </div>
            <p className="text-white/60 text-xs sm:text-sm max-w-md">
              Need directions? Tap any branch below to view its exact location in Google Maps.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {branchCoordinates.map((branch) => (
              <a
                key={branch.name}
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 hover:bg-[#9be600] text-white/90 hover:text-[#021a0e] border border-white/10 hover:border-[#9be600] transition-all group shadow-xs"
                title={`View ${branch.name} location on Google Maps`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <FaMapMarkerAlt className="text-[#9be600] group-hover:text-[#021a0e] text-sm shrink-0 transition-colors" />
                  <span className="text-xs font-bold truncate">
                    {branch.name}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9be600] group-hover:text-[#021a0e] shrink-0 ml-2">
                  <span>Maps</span>
                  <FaExternalLinkAlt className="text-[9px]" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Support Strip */}
        <div className="mt-8 p-6 rounded-2xl bg-[#032113] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-white font-bold text-base">Questions about venues or timing?</h4>
            <p className="text-white/60 text-xs sm:text-sm">Reach out to our representative directly via call or WhatsApp.</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${contactInfo.phone}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl font-bold text-sm transition-colors border border-white/10"
            >
              <FaPhoneAlt className="text-[#9be600] text-xs" />
              <span>{contactInfo.phone}</span>
            </a>
            <a
              href="/register/study-abroad-expo-october-2026"
              className="inline-flex items-center px-5 py-2.5 bg-[#9be600] hover:bg-[#a8f000] text-[#021a0e] rounded-xl font-bold text-sm transition-colors"
            >
              Pre-Register Free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaArrowRight } from "react-icons/fa";
import { expoEvent } from "@/data/expoData";

export default function ExpoCard({ city, location, date, datesList, time, mapUrl }) {
  return (
    <div className="bg-[#032113] rounded-2xl p-6 border border-white/10 hover:border-[#9be600]/60 transition-all duration-200 flex flex-col justify-between hover-lift">
      <div>
        {/* City Name */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <h3 className="text-white font-extrabold text-xl tracking-tight flex items-center gap-2">
            <FaMapMarkerAlt className="text-[#9be600] text-sm shrink-0" />
            {city}
          </h3>
        </div>

        {/* Date Display */}
        <div className="mb-4">
          <div className="flex items-center gap-2 text-[#9be600] mb-2 font-bold text-base">
            <FaCalendarAlt className="text-sm shrink-0" />
            <span>{date}</span>
          </div>
          
          {/* Discrete Dates List */}
          {datesList && datesList.length > 0 && (
            <div className="space-y-1 pl-6">
              {datesList.map((dStr, idx) => (
                <p key={idx} className="text-xs text-white/70 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#9be600]" />
                  {dStr}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Timing & Venue */}
        <div className="space-y-2 mb-6 text-sm">
          <div className="flex items-center gap-2 text-white/80">
            <FaClock className="text-white/40 text-xs shrink-0" />
            <span className="text-xs font-medium">{time}</span>
          </div>

          <div className="flex items-start gap-2 text-white/70">
            <FaMapMarkerAlt className="text-[#facc15] text-xs mt-1 shrink-0" />
            {mapUrl ? (
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs leading-relaxed hover:text-[#9be600] transition-colors underline decoration-white/20 hover:decoration-[#9be600]"
                title="View location on Google Maps"
              >
                {location}
              </a>
            ) : (
              <span className="text-xs leading-relaxed">{location}</span>
            )}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-2.5 pt-4 border-t border-white/10">
        {mapUrl && (
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-[#9be600] text-white/90 hover:text-[#021a0e] border border-white/10 hover:border-[#9be600] font-bold text-xs uppercase tracking-wider transition-all duration-200 group text-center"
          >
            <FaMapMarkerAlt className="text-[#9be600] group-hover:text-[#021a0e] text-xs shrink-0 transition-colors" />
            <span>View Location on Google Maps</span>
          </a>
        )}
        <a
          href={expoEvent.registrationPath}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#9be600] hover:bg-[#a8f000] text-[#021a0e] font-bold text-xs uppercase tracking-wider transition-colors shadow-sm text-center"
        >
          <span>Register Now</span>
          <FaArrowRight className="text-xs" />
        </a>
      </div>
    </div>
  );
}

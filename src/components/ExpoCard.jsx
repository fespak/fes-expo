"use client";
import { FaMapMarkerAlt, FaClock, FaArrowRight, FaDirections, FaCheck } from "react-icons/fa";
import { expoEvent, getDateParts } from "@/data/expoData";

const statusBadges = {
  today: { text: "Happening today", className: "bg-aqua text-ink", pulse: true },
  next: { text: "Next stop", className: "bg-royal text-white" },
  completed: { text: "Completed", className: "bg-mist text-ink/60" },
};

// One city on the schedule, styled after the poster's city/date tiles.
export default function ExpoCard({ city, location, isoDate, time, mapUrl, status }) {
  const { day, suffix, month, weekday } = getDateParts(isoDate);
  const badge = statusBadges[status];
  const completed = status === "completed";

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 transition-all duration-300 ${
        status === "today" || status === "next"
          ? "ring-2 ring-royal shadow-xl shadow-royal/15"
          : "ring-mist hover-lift"
      } ${completed ? "opacity-70" : ""}`}
    >
      {/* City + date band */}
      <div className="flex items-stretch h-24 sm:h-28">
        <div className="relative flex flex-1 flex-col justify-center bg-royal pl-5 pr-8 text-white">
          <h3 className="font-display italic font-black text-2xl tracking-tight leading-none">{city}</h3>
          <p className="mt-1.5 text-sm text-white/75 font-medium">{weekday}</p>
        </div>
        <div className="-ml-6 flex w-32 shrink-0 flex-col justify-center bg-gradient-to-br from-aqua to-[#7fe6ff] pl-8 pr-3 text-ink [clip-path:polygon(1.5rem_0,100%_0,100%_100%,0_100%)]">
          <p className="font-display italic font-black leading-none">
            <span className="text-4xl tracking-tight">{day}</span>
            <sup className="text-sm ml-0.5">{suffix}</sup>
          </p>
          <p className="mt-1 text-sm font-bold uppercase tracking-wider">{month}</p>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        {badge && (
          <span className={`mb-3.5 inline-flex self-start items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${badge.className}`}>
            {badge.pulse && <span className="size-1.5 rounded-full bg-ink motion-safe:animate-pulse" />}
            {completed && <FaCheck className="text-[9px]" aria-hidden />}
            {badge.text}
          </span>
        )}

        <ul className="space-y-2.5 text-sm text-ink/75 flex-1">
          <li className="flex items-start gap-2.5">
            <FaMapMarkerAlt className="mt-1 shrink-0 text-royal text-xs" aria-hidden />
            <span className="leading-snug">{location}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <FaClock className="shrink-0 text-royal text-xs" aria-hidden />
            <span>{time}</span>
          </li>
        </ul>

        <div className="mt-5 flex gap-2.5">
          {mapUrl && (
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-royal/20 px-3 py-2 text-xs font-bold uppercase tracking-wider text-royal hover:border-royal hover:bg-royal hover:text-white transition-colors"
              aria-label={`Directions to the FES ${city} office on Google Maps`}
            >
              <FaDirections className="text-sm" aria-hidden /> Directions
            </a>
          )}
          {completed ? (
            <span className="inline-flex flex-1 items-center justify-center rounded-full bg-ice px-3 py-2 text-xs font-bold uppercase tracking-wider text-ink/50">
              Expo held
            </span>
          ) : (
            <a
              href={expoEvent.registrationPath}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-royal px-3 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-electric transition-colors"
              aria-label={`Register for the ${city} expo`}
            >
              Register <FaArrowRight className="text-[10px]" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

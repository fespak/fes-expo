"use client";
import Image from "next/image";
import Button from "./Button";
import { expoEvent, expoSchedule, expoStats, getDateParts } from "@/data/expoData";
import { usePakistanToday } from "@/lib/useExpoStatus";
import { FaArrowRight, FaCalendarAlt, FaClock, FaTicketAlt, FaPlane } from "react-icons/fa";

const DAY_MS = 24 * 60 * 60 * 1000;

// Boarding-pass badge pinned to the poster. Shows the next city once the
// browser knows today's date; until then (and after the tour) it shows the run.
function NextStopTicket() {
  const today = usePakistanToday();
  const nextStop = today ? expoSchedule.find((s) => s.isoDate >= today) : null;

  let label = "FES Expo 2026";
  let title = `${expoSchedule.length} Cities`;
  let detail = "15–22 Dec · 11 AM – 5 PM";
  let stubTop = "Entry";
  let stubMain = "Free";

  if (nextStop) {
    const parts = getDateParts(nextStop.isoDate);
    const daysAway = Math.round((Date.parse(nextStop.isoDate) - Date.parse(today)) / DAY_MS);
    label = daysAway === 0 ? "Happening today" : "Next stop";
    title = nextStop.city;
    detail = `${parts.weekdayShort} ${parts.day} ${parts.month} · 11 AM – 5 PM`;
    stubTop = daysAway === 0 ? "Doors" : "In";
    stubMain = daysAway === 0 ? "Open" : `${daysAway} ${daysAway === 1 ? "day" : "days"}`;
  }

  return (
    <div className="drop-shadow-2xl">
      <div
        className="ticket [--cut:calc(100%_-_5.75rem)] flex items-stretch bg-white text-ink rounded-2xl"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 py-3.5 pl-4 pr-5">
          <span className="grid place-items-center size-10 shrink-0 rounded-full bg-royal text-white">
            <FaPlane className="text-sm -rotate-45" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-royal">{label}</span>
            <span className="block font-display italic font-black uppercase text-xl">{title}</span>
            <span className="block text-xs text-ink/60 font-medium">{detail}</span>
          </span>
        </div>
        <div className="w-[5.75rem] shrink-0 border-l-2 border-dashed border-mist grid place-content-center text-center leading-tight px-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/50">{stubTop}</span>
          <span className="font-display italic font-black uppercase text-royal text-lg">{stubMain}</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-ice pt-28 sm:pt-36 pb-14 sm:pb-16">
      {/* Backdrop: poster blue with angled light panels. It stops short of the
          section's bottom so the edge is plain ice and never leaves a seam. */}
      <div aria-hidden className="absolute inset-x-0 top-0 bottom-10 -z-10 overflow-hidden bg-poster">
        <div className="absolute -left-24 top-0 h-[140%] w-64 -skew-x-[20deg] bg-gradient-to-b from-white/15 to-transparent" />
        <div className="absolute left-40 top-0 h-[140%] w-16 -skew-x-[20deg] bg-gradient-to-b from-aqua/20 to-transparent" />
        <div className="absolute -right-20 bottom-0 h-[120%] w-72 -skew-x-[20deg] bg-gradient-to-t from-aqua/25 to-transparent" />
      </div>
      {/* Slanted light edge, like the poster's split */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-36 sm:h-44 bg-ice [clip-path:polygon(0_calc(100%_-_4rem),100%_0,100%_100%,0_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* Left: headline */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="inline-flex items-center gap-2.5 rounded-full bg-white/10 ring-1 ring-white/25 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-aqua opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-aqua" />
              </span>
              The wait is over — dates officially announced
            </p>

            <h1 className="mt-7 font-display italic font-black uppercase text-white tracking-tight leading-[0.82]">
              <span className="block text-4xl sm:text-6xl lg:text-[4.25rem]">FES In-House</span>{" "}
              <span className="block text-[5.5rem] sm:text-[9rem] lg:text-[10.5rem] drop-shadow-[0_10px_30px_rgba(5,15,58,0.45)]">
                E<span className="text-aqua">x</span>po
              </span>{" "}
              <span className="mt-3 inline-block -skew-x-12 rounded-lg bg-aqua px-5 py-1.5 shadow-lg shadow-ink/30">
                <span className="inline-block skew-x-12 text-ink text-4xl sm:text-5xl">2026</span>
              </span>
            </h1>

            <p className="mt-8 text-base sm:text-lg text-white/85 max-w-xl mx-auto lg:mx-0 leading-relaxed text-pretty">
              Pakistan&apos;s premier higher education expo by <strong className="text-white">FES Higher Education Consultants</strong>.
              Meet delegates from 250+ global universities, get <strong className="text-white">100% off application processing fees</strong> and
              an on-the-spot profile assessment at your nearest FES branch.
            </p>

            {/* Key facts */}
            <ul className="mt-7 flex flex-wrap justify-center lg:justify-start gap-2.5 text-sm font-semibold text-white">
              <li className="inline-flex items-center gap-2 rounded-full bg-ink/30 ring-1 ring-white/15 px-3.5 py-2">
                <FaCalendarAlt className="text-aqua" aria-hidden /> {expoEvent.dateRange}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full bg-ink/30 ring-1 ring-white/15 px-3.5 py-2">
                <FaClock className="text-aqua" aria-hidden /> {expoEvent.time}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full bg-ink/30 ring-1 ring-white/15 px-3.5 py-2">
                <FaTicketAlt className="text-aqua" aria-hidden /> Free entry
              </li>
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
              <Button variant="primary" size="lg" href={expoEvent.registrationPath} className="shadow-xl shadow-ink/30">
                Register for Free Entry <FaArrowRight className="text-sm" aria-hidden />
              </Button>
              <Button variant="outline" size="lg" href="#schedule">
                See All {expoSchedule.length} Cities
              </Button>
            </div>
          </div>

          {/* Right: the poster */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
              <div aria-hidden className="absolute -inset-8 rounded-[3rem] bg-aqua/30 blur-3xl" />
              <div className="relative rotate-2 rounded-[1.75rem] bg-white p-2 sm:p-2.5 shadow-2xl shadow-ink/50 transition-transform duration-500 motion-safe:hover:rotate-0">
                <Image
                  src={expoEvent.image.url}
                  alt={expoEvent.image.alt}
                  width={expoEvent.image.width}
                  height={expoEvent.image.height}
                  preload
                  sizes="(min-width: 640px) 448px, 92vw"
                  className="block w-full h-auto rounded-[1.3rem]"
                />
              </div>
              <div className="absolute -bottom-6 -left-3 sm:-left-10 -rotate-3">
                <NextStopTicket />
              </div>
            </div>
          </div>
        </div>

        {/* Stats card riding the slanted edge */}
        <dl className="relative mt-20 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-mist shadow-2xl shadow-ink/15 ring-1 ring-mist">
          {expoStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center justify-center bg-white px-2 sm:px-4 py-6 sm:py-7 text-center">
              <dt className="mt-1 text-xs sm:text-sm font-medium text-ink/60">{stat.label}</dt>
              <dd className="font-display italic font-black text-[1.7rem] sm:text-4xl text-royal tracking-tight whitespace-nowrap">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

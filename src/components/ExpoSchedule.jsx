"use client";
import ExpoCard from "./ExpoCard";
import SectionHeading from "./SectionHeading";
import Button from "./Button";
import { expoEvent, expoSchedule, contactInfo, eventHighlights } from "@/data/expoData";
import { usePakistanToday, getStopStatus } from "@/lib/useExpoStatus";
import { FaPhoneAlt, FaGlobe, FaCheck, FaClock } from "react-icons/fa";

export default function ExpoSchedule() {
  const today = usePakistanToday();

  return (
    <section id="schedule" className="section-padding bg-ice">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading eyebrow="Expo schedule" title={<>{expoSchedule.length} cities. <span className="text-royal">One visit</span> away.</>} align="left">
            FES In-House Expo 2026 runs {expoEvent.dateRange} at FES branches across Pakistan.
            Walk in with your documents and walk out with a plan.
          </SectionHeading>
          <p className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full bg-white px-5 py-2.5 ring-1 ring-mist text-sm font-bold text-ink shadow-sm shrink-0">
            <FaClock className="text-royal" aria-hidden /> Every day: {expoEvent.time}
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {expoSchedule.map((expo) => (
            <ExpoCard
              key={expo.id}
              city={expo.city}
              location={expo.location}
              isoDate={expo.isoDate}
              time={expo.time}
              mapUrl={expo.mapUrl}
              status={getStopStatus(expo, expoSchedule, today)}
            />
          ))}
        </div>

        {/* Event highlights (from the poster) + contact bar */}
        <div className="mt-10 grid lg:grid-cols-5 gap-5 sm:gap-6">
          <div className="lg:col-span-3 rounded-2xl bg-white p-6 sm:p-8 ring-1 ring-mist">
            <h3 className="font-display italic font-black uppercase text-2xl text-ink tracking-tight">
              Event <span className="text-royal">Highlights</span>
            </h3>
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {eventHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink/80">
                  <span className="mt-0.5 grid place-items-center size-5 shrink-0 rounded-md bg-royal text-white">
                    <FaCheck className="text-[9px]" aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t border-mist text-sm font-semibold text-royal">
              Your next international education opportunity could start with one visit!
            </p>
          </div>

          <div className="lg:col-span-2 relative overflow-hidden rounded-2xl bg-poster p-6 sm:p-8 text-white">
            <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-aqua/30 blur-2xl" />
            <h3 className="relative font-display italic font-black uppercase text-2xl tracking-tight leading-tight">
              Mark your calendar
            </h3>
            <p className="relative mt-2 text-white/80 text-sm sm:text-base">
              Join us at your nearest FES branch. Questions about venues or timing? Call or WhatsApp us.
            </p>
            <div className="relative mt-6 flex flex-col gap-2.5 text-sm font-bold">
              <a href={`tel:${contactInfo.phoneIntl}`} className="inline-flex items-center gap-2.5 hover:text-aqua transition-colors">
                <FaPhoneAlt className="text-aqua text-xs" aria-hidden /> {contactInfo.phoneDisplay}
              </a>
              <a href={`https://${contactInfo.website}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-aqua transition-colors">
                <FaGlobe className="text-aqua text-xs" aria-hidden /> {contactInfo.website}
              </a>
            </div>
            <Button variant="primary" size="md" href={expoEvent.registrationPath} className="relative mt-6 w-full sm:w-auto">
              Pre-Register Free
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

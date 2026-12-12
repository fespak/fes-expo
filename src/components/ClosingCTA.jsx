"use client";
import { expoEvent, expoSchedule, closingContent, contactInfo } from "@/data/expoData";
import Button from "./Button";
import { FaPhoneAlt, FaGlobe, FaPlane, FaArrowRight } from "react-icons/fa";

const passFields = [
  { label: "Passenger", value: "You" },
  { label: "From", value: "Your city" },
  { label: "To", value: "Your dream university" },
  { label: "Dates", value: "15–22 Dec 2026" },
  { label: "Boarding", value: expoEvent.time },
  { label: "Gate", value: "Nearest FES branch" },
];

export default function ClosingCTA() {
  return (
    <section id="register" className="relative isolate overflow-hidden section-padding bg-poster text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-full w-64 -skew-x-[20deg] bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute -right-16 bottom-0 h-full w-72 -skew-x-[20deg] bg-gradient-to-t from-aqua/20 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-aqua mb-4">
            <span className="h-0.5 w-6 rounded-full bg-aqua" /> Free registration <span className="h-0.5 w-6 rounded-full bg-aqua" />
          </p>
          <h2 className="font-display italic font-black uppercase tracking-tight leading-[0.92] text-4xl sm:text-6xl text-balance">
            {closingContent.title}
          </h2>
          <p className="mt-5 text-base sm:text-lg font-bold text-aqua">{closingContent.subtitle}</p>
          <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            {closingContent.description}
          </p>
        </div>

        {/* Boarding pass */}
        <div className="mt-12 drop-shadow-[0_30px_40px_rgba(5,15,58,0.45)]">
          <div className="sm:ticket sm:[--cut:calc(100%_-_15rem)] flex flex-col sm:flex-row overflow-hidden rounded-3xl bg-white text-ink">
            <div className="flex-1 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-mist">
                <div className="flex items-center gap-3">
                  <img src="/images/logo.png" alt="" width={1000} height={407} className="h-7 w-auto" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/50">Boarding pass</span>
                </div>
                <FaPlane className="text-royal text-xl" aria-hidden />
              </div>
              <dl className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5">
                {passFields.map((field) => (
                  <div key={field.label}>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">{field.label}</dt>
                    <dd className="mt-0.5 font-bold text-ink leading-snug">{field.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="sm:w-60 shrink-0 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-mist bg-ice p-6 sm:p-7 flex flex-col items-center justify-center text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/45">Fare</p>
              <p className="font-display italic font-black uppercase text-5xl text-royal leading-none mt-1">Free</p>
              <p className="mt-2 text-xs text-ink/60">Students &amp; parents</p>
              <Button variant="royal" size="md" href={expoEvent.registrationPath} className="mt-5 w-full">
                Register Now <FaArrowRight className="text-xs" aria-hidden />
              </Button>
              {/* Decorative barcode */}
              <div aria-hidden className="mt-5 h-8 w-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_2px,transparent_2px_4px,var(--color-ink)_4px_5px,transparent_5px_8px)] opacity-70" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm font-semibold text-white/85">
          <Button variant="outline" size="md" href="#schedule">
            View All {expoSchedule.length} Cities
          </Button>
          <a href={`tel:${contactInfo.phoneIntl}`} className="inline-flex items-center gap-2 hover:text-aqua transition-colors">
            <FaPhoneAlt className="text-aqua text-xs" aria-hidden /> Helpline: {contactInfo.phoneDisplay}
          </a>
          <a href={`https://${contactInfo.website}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-aqua transition-colors">
            <FaGlobe className="text-aqua text-xs" aria-hidden /> {contactInfo.website}
          </a>
        </div>
      </div>
    </section>
  );
}

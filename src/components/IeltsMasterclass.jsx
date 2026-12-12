"use client";
import { expoEvent } from "@/data/expoData";
import { FaGift, FaBriefcase, FaClipboardList, FaAward, FaCheck, FaArrowRight } from "react-icons/fa";
import Button from "./Button";

const benefits = [
  {
    title: "100% Processing Fee Waiver",
    description: "Save completely on application processing fees across all participating institutions during the expo.",
    icon: FaGift,
  },
  {
    title: "Spot Admissions & Assessment",
    description: "Get immediate preliminary admission evaluations and conditional offer eligibility on the spot.",
    icon: FaClipboardList,
  },
  {
    title: "Scholarship Guidance",
    description: "Access merit, diversity, and country-specific scholarships worth up to 50% or more on tuition.",
    icon: FaAward,
  },
  {
    title: "Post-Study Work Options",
    description: "Learn legal pathways for post-study work visas in the UK, Australia, Canada, USA, Europe, and Asia.",
    icon: FaBriefcase,
  },
];

const terms = [
  "Applicable to all participating universities during event days.",
  "Valid for undergraduate, postgraduate, and diploma programs.",
  "Free one-on-one document shortlisting and submission guidance.",
];

export default function SpecialOffers() {
  return (
    <section id="offers" className="section-padding bg-ice">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy">
          {/* Decoration */}
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute -left-20 -bottom-24 size-96 rounded-full bg-royal blur-3xl opacity-70" />
            <div className="absolute right-1/3 -top-24 size-72 rounded-full bg-aqua/25 blur-3xl" />
            <span className="absolute -left-4 -bottom-10 sm:-bottom-16 font-display italic font-black text-[9rem] sm:text-[15rem] leading-none text-white/[0.04] select-none">
              100%
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 p-7 sm:p-12 lg:p-14">
            {/* Offer */}
            <div className="lg:col-span-6 xl:col-span-7 text-white flex flex-col">
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-aqua mb-4">
                <span className="h-0.5 w-6 rounded-full bg-aqua" /> Expo-only privilege
              </p>
              <h2 className="font-display italic font-black uppercase tracking-tight leading-[0.9] text-4xl sm:text-6xl">
                <span className="text-aqua">100% off</span>
                <br />processing fee
              </h2>
              <p className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-xl">
                Attend FES In-House Expo 2026 in Lahore, Islamabad, Rawalpindi, Wah Cantt, Abbottabad or Peshawar and get a <strong className="text-white">full 100% processing fee discount</strong> on applications submitted at the event.
              </p>

              <ul className="mt-7 space-y-3 text-sm sm:text-base text-white/85">
                {terms.map((term) => (
                  <li key={term} className="flex items-start gap-3">
                    <span className="mt-0.5 grid place-items-center size-5 shrink-0 rounded-full bg-aqua text-ink">
                      <FaCheck className="text-[9px]" aria-hidden />
                    </span>
                    {term}
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button variant="primary" size="lg" href={expoEvent.registrationPath}>
                  Register for Free Entry <FaArrowRight className="text-sm" aria-hidden />
                </Button>
              </div>
            </div>

            {/* Benefits */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-2xl shadow-ink/40">
                <h3 className="font-display italic font-black uppercase text-xl text-ink tracking-tight mb-6">
                  What you get at the expo
                </h3>
                <ul className="space-y-6">
                  {benefits.map((benefit) => (
                    <li key={benefit.title} className="flex gap-4">
                      <div className="grid place-items-center size-11 shrink-0 rounded-xl bg-ice text-royal ring-1 ring-mist">
                        <benefit.icon className="text-base" aria-hidden />
                      </div>
                      <div>
                        <h4 className="font-bold text-ink text-sm sm:text-base mb-1">{benefit.title}</h4>
                        <p className="text-ink/65 text-sm leading-relaxed">{benefit.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

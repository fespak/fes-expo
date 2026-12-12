"use client";
import SectionHeading from "./SectionHeading";
import { whyAttendReasons } from "@/data/expoData";
import {
  FaCompass, FaGift, FaGraduationCap, FaHandshake, FaPassport,
  FaClipboardCheck, FaCheckCircle
} from "react-icons/fa";

const iconMap = {
  FaCompass: FaCompass,
  FaGift: FaGift,
  FaGraduationCap: FaGraduationCap,
  FaHandshake: FaHandshake,
  FaPassport: FaPassport,
  FaClipboardCheck: FaClipboardCheck,
};

export default function WhyAttend() {
  return (
    <section id="why-attend" className="relative isolate overflow-hidden section-padding bg-ink text-white">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-royal/50 blur-3xl" />
        <div className="absolute -right-24 top-0 h-full w-56 -skew-x-[20deg] bg-gradient-to-b from-aqua/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why attend"
          tone="dark"
          title={<>Everything you need, <span className="text-aqua">under one roof</span></>}
          className="mb-12 sm:mb-16"
        >
          Transparent admissions guidance, direct university connections and the biggest fee savings of the year, in a single visit.
        </SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whyAttendReasons.map((reason, index) => {
            const IconComponent = iconMap[reason.iconName] || FaCheckCircle;
            return (
              <div
                key={reason.id}
                className="group relative rounded-2xl bg-white/[0.04] p-6 sm:p-7 ring-1 ring-white/10 hover:bg-white/[0.07] hover:ring-aqua/50 transition-all duration-300"
              >
                <span aria-hidden className="absolute right-6 top-5 font-display italic font-black text-4xl text-white/10 group-hover:text-aqua/30 transition-colors">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="grid place-items-center size-12 rounded-xl bg-gradient-to-br from-electric to-aqua text-ink text-xl mb-5 shadow-lg shadow-electric/30">
                  <IconComponent aria-hidden />
                </div>

                <h3 className="text-lg font-bold text-white mb-2">
                  {reason.title}
                </h3>

                <p className="text-white/70 text-sm leading-relaxed">
                  {reason.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

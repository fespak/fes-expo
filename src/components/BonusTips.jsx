"use client";
import SectionHeading from "./SectionHeading";
import { bonusTips } from "@/data/expoData";
import { FaClipboardList, FaFolderOpen, FaAward, FaCheck } from "react-icons/fa";

const iconMap = {
  FaClipboardList: FaClipboardList,
  FaFolderOpen: FaFolderOpen,
  FaAward: FaAward,
};

export default function BonusTips() {
  return (
    <section id="tips" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Preparation guide"
          title={<>Get ready in <span className="text-royal">3 steps</span></>}
          className="mb-12 sm:mb-16"
        >
          Follow these steps to get an immediate evaluation and be considered for scholarships on the day.
        </SectionHeading>

        <ol className="relative grid md:grid-cols-3 gap-6 sm:gap-8">
          {/* Connector line between steps */}
          <span aria-hidden className="hidden md:block absolute left-[16%] right-[16%] top-8 border-t-2 border-dashed border-mist" />

          {bonusTips.map((tip, index) => {
            const IconComponent = iconMap[tip.iconName] || FaCheck;
            return (
              <li key={tip.id} className="relative flex flex-col items-center text-center">
                <div className="relative grid place-items-center size-16 rounded-2xl bg-royal text-white text-2xl shadow-xl shadow-royal/25">
                  <IconComponent aria-hidden />
                  <span className="absolute -right-2.5 -top-2.5 grid place-items-center size-7 rounded-full bg-aqua text-ink text-xs font-black ring-4 ring-white">
                    {index + 1}
                  </span>
                </div>
                <div className="mt-6 flex-1 rounded-2xl bg-ice p-6 sm:p-7 ring-1 ring-mist w-full">
                  <h3 className="text-lg font-bold text-ink mb-2">{tip.title}</h3>
                  <p className="text-ink/70 text-sm leading-relaxed">{tip.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

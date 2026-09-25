"use client";
import { bonusTips } from "@/data/expoData";
import { FaClipboardList, FaFolderOpen, FaAward, FaCheck } from "react-icons/fa";

const iconMap = {
  FaClipboardList: FaClipboardList,
  FaFolderOpen: FaFolderOpen,
  FaAward: FaAward,
};

export default function BonusTips() {
  return (
    <section id="tips" className="section-padding bg-[#021a0e] text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
            Preparation Guide
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            How to Prepare for the Expo
          </h2>

          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Follow these essential preparation guidelines to secure immediate evaluation and scholarship consideration.
          </p>
        </div>

        {/* Tips Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {bonusTips.map((tip, index) => {
            const IconComponent = iconMap[tip.iconName] || FaCheck;
            return (
              <div
                key={tip.id}
                className="bg-[#032113] border border-white/10 rounded-2xl p-7 flex flex-col justify-between hover-lift"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#9be600]/15 flex items-center justify-center text-[#9be600] text-xl mb-5">
                    <IconComponent />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3">
                    {tip.title}
                  </h3>

                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {tip.description}
                  </p>
                </div>

                <div className="text-xs text-[#9be600] font-semibold flex items-center gap-1.5 pt-4 border-t border-white/10">
                  <FaCheck className="text-xs" /> Step {index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

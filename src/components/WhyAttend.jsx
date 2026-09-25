"use client";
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
    <section id="why-attend" className="section-padding bg-[#021a0e] text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
            Why Attend
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
            Key Advantages of the Expo
          </h2>

          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Gain transparent admissions guidance, direct university connections, and maximum fee savings in one place.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyAttendReasons.map((reason) => {
            const IconComponent = iconMap[reason.iconName] || FaCheckCircle;
            return (
              <div
                key={reason.id}
                className="bg-[#032113] border border-white/10 hover:border-[#9be600]/50 rounded-2xl p-6 sm:p-7 hover-lift transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#9be600]/15 flex items-center justify-center text-[#9be600] text-xl mb-5">
                  <IconComponent />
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

import { bonusTips } from "@/data/expoData";
import { FaClipboardList, FaFolderOpen, FaAward, FaLightbulb } from "react-icons/fa";

// Icon mapping
const iconMap = {
  FaClipboardList: FaClipboardList,
  FaFolderOpen: FaFolderOpen,
  FaAward: FaAward,
};

// Color schemes for each card
const cardColors = [
  { bg: "bg-[#9bc65d]/10", accent: "bg-[#9bc65d]", icon: "text-[#9bc65d]" },
  { bg: "bg-[#3f8dcd]/10", accent: "bg-[#3f8dcd]", icon: "text-[#3f8dcd]" },
  { bg: "bg-gradient-to-br from-[#3f8dcd]/10 to-[#9bc65d]/10", accent: "bg-gradient-to-r from-[#3f8dcd] to-[#9bc65d]", icon: "text-[#3f8dcd]" },
];

export default function BonusTips() {
  return (
    <section id="tips" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#3f8dcd]/10 text-[#3f8dcd] font-semibold px-4 py-2 rounded-full text-sm mb-4">
            <FaLightbulb className="inline mr-2" />
            Pro Tips
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
            Bonus Tips for Students
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Make the most of your expo experience with these helpful tips
          </p>
        </div>

        {/* Tips Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {bonusTips.map((tip, index) => {
            const IconComponent = iconMap[tip.iconName];
            const colors = cardColors[index];
            return (
              <div
                key={tip.id}
                className="relative bg-white rounded-3xl p-8 shadow-xl hover-lift border border-gray-100 text-center overflow-hidden group"
              >
                {/* Background Decoration */}
                <div className={`absolute top-0 left-0 right-0 h-2 ${colors.accent}`} />
                
                {/* Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center ${colors.bg}`}>
                  {IconComponent && <IconComponent className={`text-4xl ${colors.icon}`} />}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-4">
                  {tip.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {tip.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3f8dcd]/5 to-[#9bc65d]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { whyAttendReasons } from "@/data/expoData";
import { 
  FaCompass, FaComments, FaGraduationCap, FaBriefcase, FaPassport,
  FaGlobe, FaBook, FaHandshake, FaBuilding, FaUserTie, FaFileAlt,
  FaRocket, FaCheckCircle 
} from "react-icons/fa";

// Icon mapping
const iconMap = {
  FaCompass: FaCompass,
  FaComments: FaComments,
  FaGraduationCap: FaGraduationCap,
  FaBriefcase: FaBriefcase,
  FaPassport: FaPassport,
  FaGlobe: FaGlobe,
  FaBook: FaBook,
  FaHandshake: FaHandshake,
  FaBuilding: FaBuilding,
  FaUserTie: FaUserTie,
  FaFileAlt: FaFileAlt,
  FaRocket: FaRocket,
  FaCheckCircle: FaCheckCircle,
};

export default function WhyAttend() {
  return (
    <section id="why-attend" className="section-padding bg-gradient-to-br from-[#1a1a2e] via-[#1a1a2e] to-[#2d3748]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#9bc65d]/20 text-[#9bc65d] font-semibold px-4 py-2 rounded-full text-sm mb-4">
            <FaCheckCircle className="inline mr-2" />
            Why Attend?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Attend FES Study Abroad Expo 2026?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover everything you need to kickstart your international education journey
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyAttendReasons.map((reason, index) => {
            const IconComponent = iconMap[reason.iconName];
            return (
              <div
                key={reason.id}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="flex items-start gap-4">
                  <div className="text-[#9bc65d] text-2xl flex-shrink-0">
                    {IconComponent && <IconComponent />}
                  </div>
                  <p className="text-gray-300 text-base leading-relaxed group-hover:text-white transition-colors">
                    {reason.text}
                  </p>
                </div>
                
                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3f8dcd] to-[#9bc65d] opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">
            Ready to take the first step toward your international education dreams?
          </p>
          <a
            href="#register"
            className="inline-flex items-center gap-2 bg-[#9bc65d] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#8ab54d] transition-colors shadow-lg shadow-[#9bc65d]/30"
          >
            Register for Free
            <FaRocket className="ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

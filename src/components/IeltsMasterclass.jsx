"use client";
import { expoEvent } from "@/data/expoData";
import { FaGift, FaBriefcase, FaClipboardList, FaAward, FaUniversity } from "react-icons/fa";
import Button from "./Button";

export default function SpecialOffers() {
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

  return (
    <section id="offers" className="section-padding bg-[#021a0e] text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#032113] rounded-3xl overflow-hidden border border-white/10">
          <div className="flex flex-col lg:flex-row">
            {/* Left Content Side */}
            <div className="lg:w-3/5 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <span className="text-xs sm:text-sm font-bold tracking-wider text-[#9be600] uppercase block mb-3">
                  Special Expo Privilege
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
                  100% OFF <span className="text-[#9be600]">Processing Fee</span>
                </h2>

                <p className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed">
                  Attend the FES In-House Expo 26 across Lahore, Islamabad, Rawalpindi, Wah Cantt, Abbottabad or Peshawar and receive a <strong>full 100% processing fee discount</strong> on applications submitted at the event.
                </p>

                <div className="space-y-3 mb-8 text-sm text-white/80">
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9be600]" />
                    Applicable to all participating universities during event days.
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9be600]" />
                    Valid for undergraduate, postgraduate, and diploma programs.
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9be600]" />
                    Free one-on-one document shortlisting and submission guidance.
                  </p>
                </div>
              </div>

              <div>
                <Button variant="primary" size="lg" href={expoEvent.registrationPath}>
                  Register for Free Entry
                </Button>
              </div>
            </div>

            {/* Right Benefits Side */}
            <div className="lg:w-2/5 bg-[#01140a] p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <FaUniversity className="text-[#9be600]" /> Expo Highlights
              </h3>
              <div className="space-y-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                      <benefit.icon className="text-[#9be600] text-base" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-white/60 text-xs leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

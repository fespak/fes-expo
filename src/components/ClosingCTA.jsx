import { closingContent } from "@/data/expoData";
import Button from "./Button";
import { FaRocket, FaCheck } from "react-icons/fa";

export default function ClosingCTA() {
  return (
    <section id="register" className="section-padding gradient-hero relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#9bc65d]/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
          <FaRocket className="text-5xl text-white" />
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          {closingContent.title}
        </h2>

        {/* Description */}
        <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
          {closingContent.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="xl" href="/register/study-work-around-the-globe">
            Register Now — It&apos;s Free!
          </Button>
          <Button variant="outline" size="xl" href="#schedule">
            View All Cities
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-white/70 text-sm">
          <span className="flex items-center gap-2">
            <FaCheck className="text-[#9bc65d]" /> Free Entry
          </span>
          <span className="flex items-center gap-2">
            <FaCheck className="text-[#9bc65d]" /> Free Counselling
          </span>
          <span className="flex items-center gap-2">
            <FaCheck className="text-[#9bc65d]" /> 100% Processing Fee Waiver
          </span>
          <span className="flex items-center gap-2">
            <FaCheck className="text-[#9bc65d]" /> Scholarship Info
          </span>
        </div>
      </div>
    </section>
  );
}

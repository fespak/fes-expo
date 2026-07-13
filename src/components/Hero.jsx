import Button from "./Button";
import { heroContent, studyDestinations } from "@/data/expoData";
import { FaCircle } from "react-icons/fa";
import Flag from "react-world-flags";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden pt-10"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#9bc65d]/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3f8dcd]/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <FaCircle className="w-2 h-2 text-[#9bc65d] animate-pulse" />
              <span className="text-white text-sm font-medium">May 2026 • 7 Cities Across Pakistan</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in">
              {heroContent.title}
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 font-medium mb-4 animate-slide-up">
              {heroContent.subtitle}
            </p>

            <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto lg:mx-0 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              {heroContent.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <Button variant="primary" size="lg" href="/register/study-work-around-the-globe">
                Register Now
              </Button>
              <Button variant="outline" size="lg" href="#schedule">
                View Schedule
              </Button>
            </div>

            {/* Study Destinations */}
            <div className="animate-slide-up" style={{ animationDelay: "0.6s" }}>
              <p className="text-white/70 text-sm mb-3">Explore top study destinations:</p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {studyDestinations.map((dest) => (
                  <span
                    key={dest.name}
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm hover:bg-white/20 transition-colors"
                  >
                    <Flag code={dest.code} className="w-5 h-4 rounded-sm object-cover" />
                    {dest.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex items-center justify-center mt-12 lg:mt-0 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <div className="relative w-full max-w-sm sm:max-w-lg aspect-square">
              {/* Hero Image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img 
                  src="/images/hero3.jpeg" 
                  alt="FES Study & Work Around the Globe 2026" 
                  className="w-full h-full object-cover"
                />
                {/* Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

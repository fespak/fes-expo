"use client";
import { FaBookReader, FaClock, FaCertificate, FaLightbulb, FaCheckCircle, FaRocket } from "react-icons/fa";
import Button from "./Button";

export default function IeltsMasterclass() {
  const benefits = [
    {
      title: "Certified Trainers",
      description: "Learn from British Council-certified instructors with years of experience.",
      icon: FaCertificate,
    },
    {
      title: "Score-Boosting Tips",
      description: "Master proven strategies for Listening, Reading, Writing, and Speaking.",
      icon: FaLightbulb,
    },
    {
      title: "Interactive Session",
      description: "Get your questions answered in a live Q&A with international experts.",
      icon: FaBookReader,
    },
  ];

  return (
    <section id="ielts-masterclass" className="section-padding bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
          <div className="flex flex-col lg:flex-row">
            {/* Content Side */}
            <div className="lg:w-3/5 p-8 lg:p-16">
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-block bg-[#3f8dcd]/10 text-[#3f8dcd] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider">
                  Featured Event
                </span>
                <span className="inline-block bg-[#9bc65d]/10 text-[#9bc65d] font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider">
                  Free Access
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-6 leading-tight">
                Free IELTS <span className="text-[#3f8dcd]">Masterclass</span>
              </h2>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-2xl">
                Elevate your study abroad journey with our intensive IELTS preparation session. 
                Designed for both Academic and General training candidates, this masterclass provides 
                the insights you need to hit your target band score in 2026.
              </p>

              {/* Time Badge */}
              <div className="inline-flex items-center gap-4 bg-[#1a1a2e] text-white px-6 py-4 rounded-2xl mb-10 shadow-lg shadow-[#1a1a2e]/20">
                <FaClock className="text-[#9bc65d] text-2xl" />
                <div>
                  <p className="text-xs text-gray-400 uppercase font-semibold">Session Time</p>
                  <p className="text-lg font-bold">12:00 PM – 01:00 PM</p>
                </div>
                <div className="w-px h-8 bg-white/20 mx-2 hidden sm:block"></div>
                <div className="hidden sm:block">
                  <p className="text-xs text-gray-400 uppercase font-semibold">Available In</p>
                  <p className="text-lg font-bold">All 7 Cities</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="xl" href="/register/study-work-around-the-globe">
                  Register for Masterclass
                  <FaRocket className="ml-2" />
                </Button>
                <div className="flex items-center gap-2 px-1 py-2 sm:py-0">
                  <FaCheckCircle className="text-[#9bc65d]" />
                  <span className="text-sm font-medium text-gray-500 text-nowrap">No hidden charges</span>
                </div>
              </div>
            </div>

            {/* Benefits Side */}
            <div className="lg:w-2/5 bg-gradient-to-br from-[#1a1a2e] to-[#2d3748] p-8 lg:p-12 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-8 text-center lg:text-left">What You&apos;ll Achieve</h3>
              <div className="space-y-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-5 group">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#9bc65d]/20 transition-colors">
                      <benefit.icon className="text-[#9bc65d] text-xl" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Indicator */}
              <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-4">
                <p className="text-xs text-gray-400">
                  <span className="text-white font-bold text-nowrap">100k+ Students</span> trained across Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

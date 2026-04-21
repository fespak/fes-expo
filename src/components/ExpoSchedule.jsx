import ExpoCard from "./ExpoCard";
import { expoSchedule } from "@/data/expoData";
import { FaCalendarCheck } from "react-icons/fa";

export default function ExpoSchedule() {
  return (
    <section id="schedule" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-[#9bc65d]/10 text-[#9bc65d] font-semibold px-4 py-2 rounded-full text-sm mb-4">
            <FaCalendarCheck className="inline mr-2" />
            FEST Schedule
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a1a2e] mb-4">
            7 Cities. One Mission.
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            The FES Study Abroad FEST 2026 is taking place in major cities across Pakistan. 
            Find the venue nearest to you and mark your calendar!
          </p>
        </div>

        {/* Expo Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {expoSchedule.map((expo) => (
            <ExpoCard
              key={expo.id}
              city={expo.city}
              location={expo.location}
              date={expo.date}
              day={expo.day}
              time={expo.time}
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            All events offer <strong className="text-[#9bc65d]">free entry</strong> and 
            <strong className="text-[#3f8dcd]"> free expert counselling</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaBuilding } from "react-icons/fa";

export default function ExpoCard({ city, location, date, day, time }) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-lg hover-lift border border-gray-100 overflow-hidden">
      {/* Accent color bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3f8dcd] to-[#9bc65d]" />
      
      {/* City Badge */}
      <div className="inline-flex items-center gap-2 bg-[#3f8dcd]/10 rounded-full px-4 py-1.5 mb-4">
        <FaMapMarkerAlt className="text-[#3f8dcd]" />
        <span className="text-[#3f8dcd] font-bold text-lg">{city}</span>
      </div>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <FaCalendarAlt className="text-[#9bc65d] text-lg mt-1" />
          <div>
            <p className="font-semibold text-[#1a1a2e]">{date}</p>
            <p className="text-gray-500 text-sm">{day}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <FaClock className="text-[#9bc65d] text-lg mt-1" />
          <p className="font-medium text-[#1a1a2e]">{time}</p>
        </div>

        <div className="flex items-start gap-3">
          <FaBuilding className="text-[#9bc65d] text-lg mt-1" />
          <p className="text-gray-600 text-sm leading-relaxed">{location}</p>
        </div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3f8dcd]/5 to-[#9bc65d]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  );
}

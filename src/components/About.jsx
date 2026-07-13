import { aboutContent } from "@/data/expoData";
import { FaGraduationCap, FaGlobe, FaUniversity, FaComments, FaGift } from "react-icons/fa";
import Flag from "react-world-flags";

// Country data with codes for flags (18+ destinations)
const countries = [
  { name: "United Kingdom", code: "GB" },
  { name: "Australia", code: "AU" },
  { name: "United States", code: "US" },
  { name: "Canada", code: "CA" },
  { name: "Malaysia", code: "MY" },
  { name: "China", code: "CN" },
  { name: "Türkiye", code: "TR" },
  { name: "South Korea", code: "KR" },
  { name: "Thailand", code: "TH" },
  { name: "UAE", code: "AE" },
  { name: "Germany", code: "DE" },
  { name: "Ireland", code: "IE" },
  { name: "Netherlands", code: "NL" },
  { name: "New Zealand", code: "NZ" },
  { name: "Singapore", code: "SG" },
  { name: "Hungary", code: "HU" },
  { name: "Sweden", code: "SE" },
  { name: "France", code: "FR" },
  { name: "Sri Lanka", code: "LK" },
  { name: "Vietnam", code: "VN" },
];

export default function About() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <span className="inline-block bg-[#3f8dcd]/10 text-[#3f8dcd] font-semibold px-4 py-2 rounded-full text-sm mb-4">
              <FaGraduationCap className="inline mr-2" />
              About the Expo
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1a1a2e] mb-6">
              Your Gateway to<br />
              <span className="text-[#3f8dcd]">Global Education</span>
            </h2>
            
            <div className="space-y-4">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-gray-600 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-[#9bc65d]/10 rounded-xl">
                <FaGlobe className="text-2xl text-[#9bc65d]" />
                <div>
                  <p className="font-semibold text-[#1a1a2e]">18+ Countries</p>
                  <p className="text-sm text-gray-500">Study Destinations</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#3f8dcd]/10 rounded-xl">
                <FaUniversity className="text-2xl text-[#3f8dcd]" />
                <div>
                  <p className="font-semibold text-[#1a1a2e]">250+ Universities</p>
                  <p className="text-sm text-gray-500">Under One Roof</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#9bc65d]/10 rounded-xl">
                <FaGift className="text-2xl text-[#9bc65d]" />
                <div>
                  <p className="font-semibold text-[#1a1a2e]">100% OFF</p>
                  <p className="text-sm text-gray-500">Processing Fee</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#3f8dcd]/10 rounded-xl">
                <FaComments className="text-2xl text-[#3f8dcd]" />
                <div>
                  <p className="font-semibold text-[#1a1a2e]">1-on-1 Sessions</p>
                  <p className="text-sm text-gray-500">Expert Counselling</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Section */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-[#3f8dcd]/10 to-[#9bc65d]/10 rounded-3xl p-8 lg:p-12">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#9bc65d] rounded-2xl opacity-20" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#3f8dcd] rounded-full opacity-10" />
              
              {/* Content */}
              <div className="relative text-center">
                <FaGlobe className="text-6xl text-[#3f8dcd] mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-4">
                  Premier Education Expo
                </h3>
                <p className="text-gray-600 mb-6">
                  Meet international university representatives, explore scholarship options, 
                  and get personalized guidance for your study abroad journey.
                </p>
                
                {/* Country Flags */}
                <div className="flex justify-center gap-3 flex-wrap">
                  {countries.map((country) => (
                    <div 
                      key={country.code} 
                      className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <Flag code={country.code} className="w-5 h-4 rounded-sm object-cover" />
                      <span className="text-sm font-medium text-[#1a1a2e]">{country.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

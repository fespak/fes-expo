import { 
  FaEnvelope, 
  FaPhone, 
  FaGlobe, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube, 
  FaMapMarkerAlt, 
  FaAward, 
  FaExternalLinkAlt 
} from "react-icons/fa";
import { expoEvent, expoSchedule, branchCoordinates, studyDestinations } from "@/data/expoData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: `Schedule (${expoSchedule.length} Cities)`, href: "#schedule" },
    { name: "Why Attend", href: "#why-attend" },
    { name: "100% Fee Waiver", href: "#offers" },
    { name: "Preparation Tips", href: "#tips" },
    { name: "Register Free", href: expoEvent.registrationPath },
  ];

  return (
    <footer className="bg-[#02180c] text-white border-t border-white/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden bg-white p-2 shadow-lg">
                <img 
                  src="/images/logo.png" 
                  alt="FES Higher Education Consultants" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-extrabold text-base text-white tracking-wide">FES Higher Education Consultants</p>
                <p className="text-[#9be600] text-xs font-semibold flex items-center gap-1">
                  <FaAward className="text-[#facc15]" /> 23 Years of Excellence
                </p>
              </div>
            </div>

            <p className="text-[#facc15] font-bold text-sm italic mb-3">
              &quot;We Engineer Your Future&quot;
            </p>

            <p className="text-white/70 text-sm leading-relaxed mb-6">
              FES In-House Expo 26 brings direct representation from over 250+ top global universities across Pakistan, offering 100% processing fee waivers, spot assessments, and visa guidance.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/fespak1/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 bg-white/10 hover:bg-[#9be600] hover:text-[#032b17] rounded-full flex items-center justify-center text-sm transition-all"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://www.instagram.com/fespakistan/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 bg-white/10 hover:bg-[#9be600] hover:text-[#032b17] rounded-full flex items-center justify-center text-sm transition-all"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://www.linkedin.com/company/fesconsultants" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 bg-white/10 hover:bg-[#9be600] hover:text-[#032b17] rounded-full flex items-center justify-center text-sm transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://www.youtube.com/channel/UCdfCutaMB7I51qb6t7gmoJw" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 bg-white/10 hover:bg-[#9be600] hover:text-[#032b17] rounded-full flex items-center justify-center text-sm transition-all"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links Column (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-extrabold text-white text-base mb-5 uppercase tracking-wider text-[#9be600]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#9be600] transition-colors font-medium block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Google Maps Links (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-white text-base mb-2 uppercase tracking-wider text-[#9be600]">
              Our Branches
            </h4>
            <p className="text-white/50 text-xs mb-4">View location on Google Maps:</p>
            <ul className="space-y-2 text-xs sm:text-sm text-white/75">
              {branchCoordinates.map((b) => (
                <li key={b.name}>
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-white/80 hover:text-[#9be600] group transition-colors py-0.5"
                    title={`View ${b.name} on Google Maps`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FaMapMarkerAlt className="text-[#9be600] text-xs shrink-0" />
                      <span className="truncate">{b.name}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#9be600] group-hover:underline shrink-0 ml-2">
                      <span>Map</span>
                      <FaExternalLinkAlt className="text-[9px]" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-white text-base mb-5 uppercase tracking-wider text-[#9be600]">
              Helpline & Info
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a href="tel:03418454888" className="flex items-start gap-3 text-white/80 hover:text-[#9be600] transition-colors group">
                  <FaPhone className="text-[#9be600] mt-1 shrink-0" />
                  <div>
                    <span className="block font-bold text-white group-hover:text-[#9be600]">0341-8454888</span>
                    <span className="text-xs text-white/50">Toll-free / Direct WhatsApp</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="https://www.fespak.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 hover:text-[#9be600] transition-colors">
                  <FaGlobe className="text-[#9be600] shrink-0" />
                  <span className="font-medium">www.fespak.com</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@fespak.com" className="flex items-center gap-3 text-white/80 hover:text-[#9be600] transition-colors">
                  <FaEnvelope className="text-[#9be600] shrink-0" />
                  <span className="font-medium">info@fespak.com</span>
                </a>
              </li>
            </ul>

            <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white/70">
              <strong className="text-[#9be600]">Event Timing:</strong> 11:00 AM – 5:00 PM <br />
              <strong className="text-[#facc15]">Entry:</strong> 100% Free for Students & Parents
            </div>
          </div>
        </div>

        {/* Study Destinations Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <h5 className="text-xs uppercase font-extrabold tracking-wider text-[#9be600]">
              Study Destinations
            </h5>
            <span className="text-xs text-white/50">
              Meet representatives & delegates from 17 premier study abroad countries
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {studyDestinations.map((dest, idx) => (
              <span
                key={dest.name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-white/85 font-medium hover:border-[#9be600]/40 transition-colors"
              >
                <span>{dest.name}</span>
                {idx < studyDestinations.length - 1 && (
                  <span className="text-white/20 ml-1 hidden sm:inline">•</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 bg-[#011007]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© {currentYear} FES Higher Education Consultants. All rights reserved. 23 Years of Excellence.</p>
          <div className="flex gap-6 items-center">
            <span className="text-[#9be600] font-semibold">We Engineer Your Future</span>
            <span>Pakistan • UAE • UK • Malaysia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

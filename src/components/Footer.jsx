import { FaEnvelope, FaPhone, FaGlobe, FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube, FaMapMarkerAlt, FaAward } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Schedule (8 Cities)", href: "#schedule" },
    { name: "Why Attend", href: "#why-attend" },
    { name: "100% Fee Waiver", href: "#offers" },
    { name: "Preparation Tips", href: "#tips" },
    { name: "Register Free", href: "/register/study-abroad-expo-october-2026" },
  ];

  const citiesList = [
    "Lahore (19th & 26th Oct)",
    "Islamabad (20th & 27th Oct)",
    "Rawalpindi (20th & 27th Oct)",
    "Peshawar (21st & 28th Oct)",
    "Attock (22nd Oct)",
    "Mardan (23rd Oct)",
    "Wah Cantt. (24th Oct)",
    "Abbottabad (29th Oct)",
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
              FES Study Abroad EXPO 2026 brings direct representation from over 250+ top global universities across 7 key cities in Pakistan, offering 100% processing fee waivers, spot assessments, and visa guidance.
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
                href="https://www.linkedin.com/company/fes-higher-education-consultants/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 bg-white/10 hover:bg-[#9be600] hover:text-[#032b17] rounded-full flex items-center justify-center text-sm transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://www.youtube.com/@FESHigherEducationConsultants" 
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

          {/* 8 Cities Tour Column (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-white text-base mb-5 uppercase tracking-wider text-[#9be600]">
              8 Cities Tour
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/75">
              {citiesList.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-[#9be600] text-xs shrink-0" />
                  <span>{c}</span>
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
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 bg-[#011007]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p>© {currentYear} FES Higher Education Consultants. All rights reserved. 23 Years of Excellence.</p>
          <div className="flex gap-6">
            <span className="text-[#9be600] font-semibold">We Engineer Your Future</span>
            <span>Pakistan • UAE • UK • Malaysia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

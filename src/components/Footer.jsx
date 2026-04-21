import { FaEnvelope, FaPhone, FaGlobe, FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Schedule", href: "#schedule" },
    { name: "Why Attend", href: "#why-attend" },
    { name: "Tips", href: "#tips" },
    { name: "Register", href: "#register" },
  ];

  const studyDestinations = [
    "United Kingdom",
    "United States",
    "Australia",
    "Canada",
    "Ireland",
    "New Zealand",
    "Germany",
    "Malaysia",
    "Singapore",
    "Türkiye",
    "UAE",
    "Hungary",
    "Sri Lanka",
    "Vietnam",
  ];

  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden bg-white">
                <img 
                  src="/images/logo.png" 
                  alt="FES Higher Education Consultants" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-lg">FES Higher Education Consultants</p>
                <p className="text-gray-400 text-sm">Study Abroad Experts</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              FES Higher Education Consultants proudly presents the Study Abroad FEST 2026, 
              bringing world-class education opportunities to 7 key cities across Pakistan this May.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="https://www.facebook.com/fespak1/" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#9bc65d] transition-colors">
                <FaFacebookF />
              </a>
              <a href="https://www.linkedin.com/company/fesconsultants/posts/?feedView=all" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#9bc65d] transition-colors">
                <FaLinkedinIn />
              </a>
              <a href="https://www.instagram.com/fesconsultants" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#9bc65d] transition-colors">
                <FaInstagram />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#9bc65d] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Study Destinations */}
          <div>
            <h4 className="font-bold text-lg mb-6">Study Destinations</h4>
            <ul className="space-y-3">
              {studyDestinations.map((dest) => (
                <li key={dest}>
                  <span className="text-gray-400">{dest}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-[#9bc65d] mt-1" />
                <span className="text-gray-400">info@fespak.com</span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-[#9bc65d] mt-1" />
                <span className="text-gray-400">+92 341 8454888</span>
              </li>
              <li className="flex items-start gap-3">
                <FaGlobe className="text-[#9bc65d] mt-1" />
                <span className="text-gray-400">www.fespak.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© {currentYear} FES Higher Education Consultants. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { contactInfo, quickLinks, socialIcons, supportLinks } from "../data/footer/data";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden shadow-inner font-inter">
      {/* Wave background */}
      <svg
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        className="w-full h-45 sm:h-55 md:h-65"
      >
        <path
          fill="#173f3a"
          d="M0,160 C200,200 420,140 640,140 860,140 1080,200 1440,170 L1440,300 L0,300 Z"
        />
      </svg>

      <div className="bg-[#173f3a] text-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-10 md:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <Link to="/" className="inline-block mb-3">
                <img
                  src="/logo1.png"
                  alt="NauloMart Logo"
                  className="h-10 w-auto"
                />
              </Link>
              <p className="text-gray-300 text-xs leading-relaxed max-w-sm">
                NauloMart is your trusted online marketplace delivering quality
                products at affordable prices across Nepal.
              </p>
              <div className="flex space-x-3 mt-4">
                {socialIcons.map(({ Icon, to }, idx) => (
                  <Link
                    to={to}
                    key={idx}
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                    aria-label="social link"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold mb-4 tracking-wide">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs">
                {quickLinks.map(({ label, to }, idx) => (
                  <li key={idx}>
                    <Link
                      to={to}
                      className="hover:text-white transition-colors duration-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-sm font-semibold mb-4 tracking-wide">
                Support
              </h3>
              <ul className="space-y-2 text-xs">
                {supportLinks.map(({ label, to }, idx) => (
                  <li key={idx}>
                    <Link
                      to={to}
                      className="hover:text-white transition-colors duration-300"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold mb-4 tracking-wide">
                Contact
              </h3>
              <ul className="space-y-2 text-xs text-gray-300">
                {contactInfo.map((info, idx) => (
                  <li key={idx}>{info}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom copyright */}
          <div className="mt-8 border-t border-white/20 pt-3 text-center text-[11px] sm:text-xs text-gray-400 font-light select-none">
            <span className="block sm:inline">© {new Date().getFullYear()} NauloMart.</span>{" "}
            <span className="block sm:inline">All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

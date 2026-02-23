import { contactInfo, socialIcons } from "../data/footer/data";
import { Link } from "react-router-dom";
import logo2 from "../assets/logo2.png";

const Footer = () => {
  return (
    <footer className="w-full font-inter">
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-20"
      >
        <path
          fill="#173f3a"
          d="M0,60 C240,100 480,40 720,50 960,60 1200,90 1440,70 L1440,120 L0,120 Z"
        />
      </svg>

      <div className="bg-[#173f3a] text-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-16 lg:gap-24">
            <div className="flex flex-col gap-2">
              <Link to="/" className="inline-flex items-center">
                <img
                  src={logo2}
                  alt="NauloMart Logo"
                  className="h-12 w-auto"
                />
              </Link>
              <span className="text-[10px] text-gray-400 tracking-wide">
                Smart Shopping in Nepal
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-gray-300 text-[11px] leading-relaxed max-w-xs">
                Trusted online marketplace delivering quality products across
                Nepal.
              </p>

              <div className="flex space-x-3">
                {socialIcons.map(({ Icon, to }, idx) => (
                  <Link
                    to={to}
                    key={idx}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white transition"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold mb-2 tracking-wide uppercase text-gray-100">
                Contact
              </h3>
              <ul className="space-y-1 text-[11px] text-gray-300">
                {contactInfo.map((info, idx) => (
                  <li key={idx} className="hover:text-white transition">
                    {info}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-4 border-t border-white/10 pt-2 text-center text-[10px] text-gray-400">
            © {new Date().getFullYear()} NauloMart. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

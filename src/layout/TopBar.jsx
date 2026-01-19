import { Phone } from "lucide-react";
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="bg-[#2c6e49] text-white text-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">

        {/* Left - Phone (Desktop only) */}
        <div className="hidden md:flex items-center gap-2 min-w-35">
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium">+977 9800000000</span>
        </div>

        {/* Center - Promo */}
        <div className=" flex items-center gap-2 justify-center flex-1">
          <span>Get 50% Off on Selected Items</span>
          <span className="opacity-60">|</span>
          <Link
            to="#"
            className="font-semibold hover:underline underline-offset-4"
          >
            Shop Now
          </Link>
        </div>

        {/* Right - Spacer (keeps center perfectly aligned) */}
        <div className="hidden md:block min-w-35" />

      </div>
    </div>
  );
};

export default TopBar;

import { FaWhatsapp, FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";

const BecomeaSeller = () => {
  return (
    <div>
      <section className="relative w-full min-h-screen overflow-hidden">
        {/* Background Image */}
        <img
          src="./Become a Seller.png"
          alt="Become a Seller"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/20"></div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col lg:flex-row flex-wrap items-center justify-between min-h-screen px-6 sm:px-10 lg:px-20 py-12">
          {/* Left Text */}
          <div className="w-full lg:w-2/3 max-w-4xl text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-white font-extrabold leading-tight tracking-tight">
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                GROW YOUR
              </span>
              <span className="block text-blue-400 text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                BUSINESS
              </span>
              <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mt-2">
                WITH US!
              </span>
            </h1>

            <p className="mt-6 text-gray-200 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base">
              Join NauloMart and take your business to the next level with our
              growing marketplace and trusted platform.
            </p>

            <button className="mt-8 px-8 py-3 bg-blue-500 hover:bg-blue-600 transition text-white font-semibold rounded-full shadow-lg">
              Start Selling Today
            </button>
          </div>

          {/* Right Card */}
          <div className="w-full lg:w-1/3 max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-7">
            <h2 className="text-2xl font-bold text-gray-800">
              Become a Seller on NauloMart
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Already have an account?{" "}
              <button className="text-blue-500 hover:underline font-medium">
                Login
              </button>
            </p>

            <h3 className="text-lg font-semibold text-center mt-6 text-gray-700">
              Contact Us for Access
            </h3>

            {/* Social Links */}
            <div className="flex justify-center gap-6 mt-5">
              <Link
                to="https://api.whatsapp.com/message/P2LICPEUG3BYK1?autoload=1&app_absent=0"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-3xl text-green-500 hover:scale-110 hover:text-green-600 transition" />
              </Link>
              <Link
                to="https://www.facebook.com/profile.php?id=61584861010067"
                aria-label="Facebook"
              >
                <FaFacebook className="text-3xl text-blue-500 hover:scale-110 hover:text-blue-600 transition" />
              </Link>
              <Link
                to="https://www.instagram.com/naulomart/"
                aria-label="Instagram"
              >
                <FaInstagram className="text-3xl text-pink-500 hover:scale-110 hover:text-pink-600 transition" />
              </Link>
              <Link
                to="https://www.tiktok.com/@naulomart.com"
                aria-label="TikTok"
              >
                <FaTiktok className="text-3xl text-gray-800 hover:scale-110 hover:text-black transition" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <h3 className="text-4xl font-mono flex justify-center mt-10">
        New Seller Benefits
      </h3>
      <section className="max-w-6xl mx-auto px-6 mt-8 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white shadow-xl rounded-2xl p-6 text-center border hover:-translate-y-1 transition">
            <h4 className="text-xl font-bold text-gray-800">
              Low Commission Fees
            </h4>
            <p className="text-gray-500 mt-2 text-sm">
              Start selling with minimal costs and maximize your profit.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 text-center border hover:-translate-y-1 transition">
            <h4 className="text-xl font-bold text-gray-800">
              Huge Customer Reach
            </h4>
            <p className="text-gray-500 mt-2 text-sm">
              Access thousands of daily shoppers across Nepal.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 text-center border hover:-translate-y-1 transition">
            <h4 className="text-xl font-bold text-gray-800">
              Fast & Secure Payments
            </h4>
            <p className="text-gray-500 mt-2 text-sm">
              Receive payments quickly with our secure payout system.
            </p>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 text-center border hover:-translate-y-1 transition">
            <h4 className="text-xl font-bold text-gray-800">
              24/7 Seller Support
            </h4>
            <p className="text-gray-500 mt-2 text-sm">
              Our team is always ready to assist you whenever needed.
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg">
            Become a Seller Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default BecomeaSeller;

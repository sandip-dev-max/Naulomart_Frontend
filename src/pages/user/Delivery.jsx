import { Link } from "react-router-dom";

const Delivery = () => {
  return (
    <div className=" bg-linear-to-b from-[#fefee3] py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-4">
          Delivery Service 🚚
        </h2>

        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          We work with trusted delivery partners to make sure your orders reach you safely 
          and in good condition.
        </p>

        {/* Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-lg border hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold text-gray-800">Timely Delivery</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Orders are delivered within a reasonable time frame based on location.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold text-gray-800">Service Coverage</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Delivery available in supported areas across Nepal.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold text-gray-800">Cash on Delivery</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Convenient payment option available on selected orders.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border hover:-translate-y-1 transition">
            <h3 className="text-xl font-semibold text-gray-800">Secure Packaging</h3>
            <p className="text-gray-500 mt-2 text-sm">
              Products are packed properly to minimize any damage.
            </p>
          </div>

        </div>

        {/* Steps Section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold mb-6">Delivery Process</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">

            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <span className="text-3xl">🛍️</span>
              <h4 className="font-semibold text-lg mt-2">Order Placed</h4>
              <p className="text-gray-500 text-sm mt-1">
                You place the order on NauloMart.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <span className="text-3xl">📦</span>
              <h4 className="font-semibold text-lg mt-2">Prepared & Packed</h4>
              <p className="text-gray-500 text-sm mt-1">
                The product is prepared and safely packed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border">
              <span className="text-3xl">🚚</span>
              <h4 className="font-semibold text-lg mt-2">Delivered</h4>
              <p className="text-gray-500 text-sm mt-1">
                The delivery partner brings it to your address.
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}
        <Link to="/" className="flex justify-center mt-12">
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg">
            Start Shopping
          </button>
        </Link>

      </div>
    </div>
  );
};

export default Delivery;

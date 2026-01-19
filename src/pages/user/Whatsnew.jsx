import { products } from "../../data/home/productData";

const Whatsnew = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] to-white py-14">
      <h3 className="text-4xl font-bold text-center mb-4">
        What's New 🚀
      </h3>

      <p className="text-center text-gray-600 mb-10">
        Check out the latest and trending products on NauloMart
      </p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-2xl p-4 border hover:shadow-2xl hover:-translate-y-1 transition"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-48 rounded-xl"
            />

            <h4 className="mt-4 text-lg font-semibold text-gray-800">
              {item.name}
            </h4>

            <p className="text-blue-600 font-bold mt-1">
              {item.price}
            </p>

            <button className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              View Product
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Whatsnew;

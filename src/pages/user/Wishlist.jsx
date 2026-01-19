import { MdDelete } from "react-icons/md";

const Wishlist = () => {
  return (
    <div className="h-screen bg-linear-to-b from-[#fefee3] pt-20">
      <h1 className="mb-10 text-center text-2xl font-bold">Wishlist</h1>

      <div className="mx-auto max-w-5xl justify-center px-6 md:flex md:space-x-6 xl:px-0">
        <div className="rounded-lg md:w-2/3">
          {/* Wishlist Item */}
          <div className="justify-between mb-6 rounded-lg bg-white p-6 shadow-md sm:flex sm:justify-start">
            <img
              src="./product/jbl.webp"
              alt="product"
              className="w-full rounded-lg sm:w-40"
            />

            <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
              <div className="mt-5 sm:mt-0">
                <h2 className="text-lg font-bold text-gray-900">
                  Product Name
                </h2>
                <p className="mt-1 text-xs text-gray-700">
                  Short product description goes here
                </p>
              </div>

              <div className="mt-4 sm:mt-0 sm:flex sm:flex-col sm:items-end justify-between">
                <p className="text-md font-semibold text-gray-800">
                  Rs 999
                </p>

                <div className="flex items-center gap-4 mt-4 sm:mt-6">
                  <button className="rounded-md bg-blue-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-600">
                    Move to Cart
                  </button>

                  <MdDelete className="text-red-500 hover:text-red-600 cursor-pointer" size={22}/>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Wishlist;

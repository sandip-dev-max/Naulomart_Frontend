import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactPaginate from "react-paginate";

import { fetchProducts } from "../../store/productSlice";
import { fetchBrands } from "../../store/brandSlice";
import { STATUSES } from "../../global/misc/statuses";

import { cards } from "../../data/home/categoryData";
import { helpyoushopData } from "../../data/home/helpYouShop";

import Brand from "../../components/home/Brand";
import BestDeals from "../../components/home/BestDeals";
import Helpyoushop from "../../components/home/HelpYouShop";
import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import ProductCard from "../../components/home/ProductCard";

const Home = () => {
  const dispatch = useDispatch();

  const {
    products = [],
    status,
    error,
  } = useSelector((state) => state.product);

  const {
    brands = [],
    status: brandStatus,
    error: brandError,
  } = useSelector((state) => state.brand);

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const pageCount = Math.ceil(products.length / itemsPerPage);

  const paginatedProducts = products.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handlePageClick = (event) => {
    setCurrentPage(event.selected);
  };

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchBrands());
  }, [dispatch]);

  const getFirstImage = (productImages) => {
    if (!productImages) return null;

    if (Array.isArray(productImages)) return productImages[0];

    try {
      const parsed = JSON.parse(productImages);
      return Array.isArray(parsed) ? parsed[0] : null;
    } catch {
      return null;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] to-white">
      <div className="flex justify-center px-4">
        <Hero />
      </div>

      <h2 className="container mx-auto mt-8 mb-6 px-4 text-2xl md:text-3xl font-semibold">
        Shop Our Top Categories
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 pb-12">
        {cards.map((card) => (
          <Categories
            key={card.id}
            image={card.image}
            title={card.title}
          />
        ))}
      </div>
  
      <h2 className="container mx-auto mt-12 mb-6 px-4 text-2xl md:text-3xl font-semibold">
        Best Deals
      </h2>
      <div className="container mx-auto px-4">
        <BestDeals />
      </div>

      <h2 className="container mx-auto mt-12 mb-6 px-4 text-2xl md:text-3xl font-semibold">
        Choose by Brand
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-12">
        {brandStatus === STATUSES.LOADING &&
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-24 bg-gray-100 animate-pulse rounded-lg"
            />
          ))}

        {brandStatus === STATUSES.ERROR && (
          <p className="col-span-full text-center text-red-500">
            {brandError || "Failed to load brands"}
          </p>
        )}

        {brandStatus === STATUSES.SUCCESS &&
          brands.map((brand) => (
            <Brand
              key={brand.id}
              title={brand.brandName}
              image={`${import.meta.env.VITE_API_URL}/uploads/${brand.brandImage}`}
              description={`Shop ${brand.brandName} products`}
            />
          ))}
      </div>

            {/* ================= PROMO BANNER ================= */}
      <div className="relative mt-7 w-full h-[80vh] md:h-[90vh] lg:h-screen overflow-hidden">
        <img
          src="./home.png"
          alt="home"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
        />

        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 sm:left-auto sm:right-8 sm:translate-x-0 bg-[#013d28cc] text-white p-5 sm:p-8 rounded-md max-w-[90%] sm:max-w-sm md:max-w-md lg:max-w-lg shadow-lg">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Get 50% Off on Selected Items
          </h1>

          <p className="text-sm sm:text-lg">
            Shopping is a bit of a relaxing hobby for me, which is sometimes
            troubling for the back balance.
          </p>

          <button className="bg-[#013d28] py-2 px-4 rounded-md mt-4 hover:bg-[#013d28cc]">
            Shop Now
          </button>
        </div>
      </div>

      <h2 className="container mx-auto mt-12 mb-6 px-4 text-2xl md:text-3xl font-semibold">
        Weekly Popular Products
      </h2>

      <div className="container mx-auto grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4">
        {status === STATUSES.LOADING &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-72 bg-gray-100 animate-pulse rounded-lg"
            />
          ))}

        {status === STATUSES.ERROR && (
          <p className="col-span-full text-center text-red-500">
            {error || "Failed to load products"}
          </p>
        )}

        {status === STATUSES.SUCCESS &&
          paginatedProducts.map((product) => {
            const imageName = getFirstImage(product.productImages);

            return (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.productName}
                description={product.productDescription}
                price={product.productPrice}
                image={
                  imageName
                    ? `${import.meta.env.VITE_API_URL}/uploads/${imageName}`
                    : "/no-image.png"
                }
              />
            );
          })}
      </div>

      {status === STATUSES.SUCCESS && products.length > itemsPerPage && (
        <div className="flex justify-center mt-8">
          <ReactPaginate
            previousLabel="← Prev"
            nextLabel="Next →"
            pageCount={pageCount}
            onPageChange={handlePageClick}
            containerClassName="flex gap-2"
            pageClassName="px-4 py-2 border rounded-lg cursor-pointer hover:bg-gray-100"
            activeClassName="bg-black text-white"
            previousClassName="px-4 py-2 border rounded-lg cursor-pointer"
            nextClassName="px-4 py-2 border rounded-lg cursor-pointer"
            disabledClassName="opacity-50 cursor-not-allowed"
          />
        </div>
      )}

      <h2 className="container mx-auto mt-12 mb-6 px-4 text-2xl md:text-3xl font-semibold">
        Services to help you shop
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 pb-12">
        {helpyoushopData.map((item) => (
          <Helpyoushop
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;

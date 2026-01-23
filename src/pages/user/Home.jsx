import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProducts } from "../../store/productSlice";
import { fetchBrands } from "../../store/brandSlice";
import { STATUSES } from "../../global/misc/statuses";

// Static UI data
import { cards } from "../../data/home/categoryData";
import { helpyoushopData } from "../../data/home/helpYouShop";

// Components
import Brand from "../../components/home/Brand";
import BestDeals from "../../components/home/BestDeals";
import Helpyoushop from "../../components/home/HelpYouShop";
import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import ProductCard from "../../components/home/ProductCard";


const Home = () => {
  const dispatch = useDispatch();

  /* ================= REDUX STATE ================= */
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

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchBrands());
  }, [dispatch]);

  /* ================= HELPERS ================= */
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
      {/* ================= HERO ================= */}
      <div className="flex justify-center px-4">
        <Hero />
      </div>

      {/* ================= CATEGORIES ================= */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Shop Our Top Categories
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 pb-12">
        {cards.map((card) => (
          <Categories
            key={card.id}
            image={card.image}
            title={card.title}
          />
        ))}
      </div>

      {/* ================= BEST DEALS ================= */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Best Deals
      </h2>
      <div className="container mx-auto px-4">
      <BestDeals />  
      </div>
      

      {/* ================= BRANDS ================= */}
      <h2 className="container mx-auto mt-12 mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Choose by Brand
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 pb-12">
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

      {/* ================= PRODUCTS GRID ================= */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Weekly Popular Products
      </h2>

      <div className="container mx-auto grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  p-4">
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
          products.map((product) => {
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

      {/* ================= HELP YOU SHOP ================= */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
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

import { cards } from "../../data/home/categoryData";
import { brands } from "../../data/home/brandData";
import Brand from "../../components/home/Brand";
import BestDeals from "../../components/home/BestDeals";
import Helpyoushop from "../../components/home/HelpYouShop";
import { helpyoushopData } from "../../data/home/helpYouShop";
import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import Cart from "../../components/home/Cart";
import { productData } from "../../data/home/productData";

const Home = () => {

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] to-white">
      {/* Hero */}
      <div className="flex justify-center px-4">
        <Hero />
      </div>

      {/* Categories Section */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Shop Our Top Categories
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 pb-12">
        {cards.map((card) => (
          <Categories key={card.id} image={card.image} title={card.title} />
        ))}
      </div>

      {/* Best Deals Section */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Best Deals
      </h2>

      <BestDeals />

      {/* Brands Section */}
      <h2 className="container mx-auto mt-12 mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Choose by Brand
      </h2>

      <div className="container mx-auto px-4 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 pb-12">
        {brands.map((brand) => (
          <Brand
            key={brand.id}
            image={brand.image}
            title={brand.title}
            description={brand.description}
          />
        ))}
      </div>

      {/* Weekly Popular Products */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Weekly Popular Products
      </h2>

      <BestDeals />

      {/* Get 50% Off */}
      <div className="relative mt-7 w-full h-[80vh] md:h-[90vh] lg:h-screen overflow-hidden">
        <img
          src="./home.png"
          alt="home"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
        />

        <div
          className="
      absolute
      top-1/3
      left-1/2 -translate-x-1/2
      sm:left-auto sm:right-8 sm:translate-x-0
      bg-[#013d28cc]
      text-white
      p-5 sm:p-8
      rounded-md
      max-w-[90%] sm:max-w-sm md:max-w-md lg:max-w-lg
      shadow-lg
    "
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Get 50% Off on Selected Items
          </h1>

          <p className="text-sm sm:text-lg md:text-xl font-light leading-relaxed">
            Shopping is a bit of a relaxing hobby for me, which is sometimes
            troubling for the back balance.
          </p>

          <button className="bg-[#013d28] text-white py-2 px-4 rounded-md mt-4 hover:bg-[#013d28cc]">
            Shop Now
          </button>
        </div>
      </div>

      {/* Today's Best Deals - Menu filter */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Weekly Popular Products
      </h2>
      {/* Filtered products grid */}
      <div className="container mx-auto grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-4">
      {productData.map((product) => (
          <Cart
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
          />
      ))}
      </div>

      {/* Help You Shop */}
      <h2 className="container mx-auto mt-8 sm:mt-12 mb-4 sm:mb-6 px-4 text-xl sm:text-2xl md:text-3xl font-semibold">
        Services to help you shop
      </h2>
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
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

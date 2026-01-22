import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchBestDeals } from "../../store/bestDealSlice";
import { STATUSES } from "../../global/misc/statuses";
import { addToCart } from "../../store/cartSlice";

export default function BestDeals() {
  const dispatch = useDispatch();

  const { products = [], status } = useSelector(
    (state) => state.bestDeals
  );
  const { token } = useSelector((state) => state.auth);

  /* ================= FETCH ================= */
  useEffect(() => {
    if (status === STATUSES.IDLE) {
      dispatch(fetchBestDeals());
    }
  }, [dispatch, status]);


  const getImage = (images) => {
    if (!images) return "/no-image.png";
    if (Array.isArray(images)) return images[0];
    try {
      const parsed = JSON.parse(images);
      return parsed?.[0] || "/no-image.png";
    } catch {
      return "/no-image.png";
    }
  };

  /* ================= ADD TO CART ================= */
  const handleAddToCart = (e, item) => {
    e.stopPropagation();

    if (!token) {
      alert("Please login to add items to cart");
      return;
    }

    dispatch(
      addToCart({
        productId: Number(item.product.id),
        bestDealsId: Number(item.id),
        quantity: 1,
      })
    );
  };

  /* ================= UI ================= */
  return (
    <section>
      <div className="container mx-auto px-4 max-w-7xl ">
        <Swiper
          slidesPerView={1.5}
          spaceBetween={15}
          modules={[Pagination]}
          breakpoints={{
            640: { slidesPerView: 2.5 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {products.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl">
                
                {/* IMAGE */}
                <div className="relative h-52 sm:h-66 w-full overflow-hidden">
                  <img
                    src={`${import.meta.env.VITE_API_URL}/uploads/${getImage(
                      item.product?.productImages
                    )}`}
                    alt={item.product?.productName}
                    className="h-full w-full transition-all duration-500 ease-out group-hover:blur-[2px]"
                  />

                  {/* GRADIENT */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* HOVER TEXT */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 text-white transform translate-y-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <h3 className="text-base sm:text-lg font-semibold leading-tight">
                      {item.product?.productName}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-gray-200 line-clamp-2">
                      {item.product?.productDescription}
                    </p>

                    {item.discountPercent && (
                      <span className="mt-2 inline-block text-xs font-semibold text-green-400">
                        {item.discountPercent}% OFF
                      </span>
                    )}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="relative p-4">
                  <h2 className="text-sm font-medium text-gray-900 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:opacity-0">
                    {item.product?.productName}
                  </h2>

                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-base font-semibold text-gray-900">
                      Rs {item.product?.productPrice}
                    </p>

                    <button
                      onClick={(e) => handleAddToCart(e, item)}
                      className="rounded-lg bg-black px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-medium text-white transform translate-y-4 opacity-0 transition-all duration-300 ease-out delay-100 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gray-900"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

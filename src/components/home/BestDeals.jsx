import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { useState } from "react";
import { Heart } from "lucide-react";
import { slidesData } from "../../data/home/deals";

export default function BestDeals() {
  const [likedIds, setLikedIds] = useState([]);

  function toggleLike(id) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <Swiper
          slidesPerView={1.5}
          spaceBetween={15}
          modules={[Pagination]}
          breakpoints={{
            640: { slidesPerView: 2.5, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 25 },
            1024: { slidesPerView: 4, spaceBetween: 30 },
          }}
          className="pb-8"
        >
          {slidesData.map(({ id, title, description, price, image }) => (
            <SwiperSlide
              key={id}
              className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl cursor-pointer flex flex-col"
            >
              <div className="relative h-66 w-full overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition-all duration-500 ease-out group-hover:blur-[2px]"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 text-white transform translate-y-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                  <h3 className="text-lg font-semibold leading-tight">{title}</h3>
                  <p className="mt-1 text-sm text-gray-200 line-clamp-2">
                    {description}
                  </p>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <button
                    type="button"
                    aria-pressed={likedIds.includes(id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(id);
                    }}
                    className={`rounded-full p-2 backdrop-blur transition-all duration-300 hover:text-red-500
                      ${
                        likedIds.includes(id)
                          ? "bg-red-500 text-white scale-110"
                          : "bg-white/20 text-white hover:bg-white/30"
                      }
                    `}
                  >
                    <Heart
                      size={18}
                      className={`transition-all duration-300 ${
                        likedIds.includes(id) ? "fill-white" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="relative p-4 flex flex-col grow">
                <h2 className="text-sm font-medium text-gray-900 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:opacity-0">
                  {title}
                </h2>

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-base font-semibold text-gray-900">₹{price}</p>

                  <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transform translate-y-4 opacity-0 transition-all duration-300 ease-out delay-100 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gray-900">
                    Add to Cart
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

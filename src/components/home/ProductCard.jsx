import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cartSlice";

const ProductCard = ({
  id,          
  image,
  title,
  description,
  price,
}) => {
  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.auth);

  const handleAddToCart = (e) => {
    e.stopPropagation();

    if (!token) {
      alert("Please login first");
      return;
    }

    dispatch(
      addToCart({
        productId: Number(id),
        quantity: 1,
      })
    );
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl">
      {/* IMAGE */}
      <div className="relative h-52 sm:h-66 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full transition-all duration-500 ease-out group-hover:blur-[2px]"
        />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* HOVER TEXT */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 text-white transform translate-y-6 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <h3 className="text-base sm:text-lg font-semibold leading-tight">
            {title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-gray-200 line-clamp-2">
            {description}
          </p>
        </div>


      </div>

      {/* CONTENT */}
      <div className="relative p-4">
        <h2 className="text-sm font-medium text-gray-900 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:opacity-0">
          {title}
        </h2>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-base font-semibold text-gray-900">
            Rs {price}
          </p>

          <button
            onClick={handleAddToCart}
            className="rounded-lg bg-black px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm font-medium text-white transform translate-y-4 opacity-0 transition-all duration-300 ease-out delay-100 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-gray-900"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import {
  searchProducts,
  fetchProductsByCategory,
  fetchProductsByBrand,
} from "../../store/productSlice";

import { STATUSES } from "../../global/misc/statuses";
import ProductCard from "../../components/home/ProductCard";

const Search = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q");
  const category = searchParams.get("category");
  const brand = searchParams.get("brand");

  const { products = [], status, error } = useSelector(
    (state) => state.product
  );

  /* ================= IMAGE HELPER ================= */
  const getFirstImage = (productImages) => {
    if (!productImages) return null;

    if (Array.isArray(productImages)) {
      return productImages[0];
    }

    if (typeof productImages === "string") {
      try {
        const parsed = JSON.parse(productImages);
        return Array.isArray(parsed) ? parsed[0] : productImages;
      } catch {
        return productImages;
      }
    }

    return null;
  };

  /* ================= FETCH LOGIC ================= */
  useEffect(() => {
    if (query) {
      dispatch(searchProducts(query));
    } else if (category) {
      dispatch(fetchProductsByCategory(category));
    } else if (brand) {
      dispatch(fetchProductsByBrand(brand));
    }
  }, [query, category, brand, dispatch]);

  const title = query
    ? `Search results for "${query}"`
    : category
    ? `Category: ${category}`
    : brand
    ? `Brand: ${brand}`
    : "Products";

  return (
    <div className="bg-linear-to-b from-[#fefee3]">
    <div className="container mx-auto px-4 py-8 min-h-screen ">
      <h1 className="text-2xl md:text-3xl font-semibold mb-6">
        {title}
      </h1>

      {/* ===== LOADING ===== */}
      {status === STATUSES.LOADING && (
        <p className="text-center text-gray-500">
          Loading products...
        </p>
      )}

      {/* ===== ERROR ===== */}
      {status === STATUSES.ERROR && (
        <p className="text-center text-red-500">
          {error || "Something went wrong"}
        </p>
      )}

      {/* ===== EMPTY ===== */}
      {status === STATUSES.SUCCESS && products.length === 0 && (
        <p className="text-center text-gray-500">
          No products found
        </p>
      )}

      {/* ===== PRODUCTS ===== */}
      {status === STATUSES.SUCCESS && products.length > 0 && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const imageName = getFirstImage(
              product.productImages
            );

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
      )}
    </div>
    </div>
  );
};

export default Search;

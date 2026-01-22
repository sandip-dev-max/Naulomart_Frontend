import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { fetchProductsByBrand } from "../../store/productSlice";
import { fetchBestDealsByBrand } from "../../store/bestDealSlice";
import { STATUSES } from "../../global/misc/statuses";
import ProductCard from "../../components/home/ProductCard";

const BrandProducts = () => {
  const { brandName } = useParams();
  const dispatch = useDispatch();

  const { products = [], status: productStatus } = useSelector(
    (state) => state.product
  );

  const { products: bestDeals = [], status: dealStatus } = useSelector(
    (state) => state.bestDeals
  );

  useEffect(() => {
    dispatch(fetchProductsByBrand(brandName));
    dispatch(fetchBestDealsByBrand(brandName));
  }, [dispatch, brandName]);

  const getFirstImage = (images) => {
    if (!images) return null;
    if (Array.isArray(images)) return images[0];
    try {
      const parsed = JSON.parse(images);
      return parsed?.[0] || null;
    } catch {
      return null;
    }
  };

  /* ✅ JOIN BEST DEALS WITH PRODUCTS */
  const mergedProducts = [
    ...bestDeals
      .map((deal) => {
        const product = products.find(
          (p) => p.id === deal.productId
        );
        if (!product) return null;

        return {
          ...product,
          bestDealId: deal.id,
          discountPercent: deal.discountPercent,
          _type: "bestDeal",
        };
      })
      .filter(Boolean),

    ...products
      .filter(
        (p) =>
          !bestDeals.some((deal) => deal.productId === p.id)
      )
      .map((p) => ({
        ...p,
        _type: "product",
      })),
  ];

  const isLoading =
    productStatus === STATUSES.LOADING ||
    dealStatus === STATUSES.LOADING;

  const isError =
    productStatus === STATUSES.ERROR ||
    dealStatus === STATUSES.ERROR;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <h1 className="container mx-auto mb-8 text-2xl font-semibold">
        Products by <span className="capitalize">{brandName}</span>
      </h1>

      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-72 bg-gray-200 animate-pulse rounded-lg"
            />
          ))}

        {isError && (
          <p className="col-span-full text-center text-red-500">
            Failed to load products
          </p>
        )}

        {!isLoading &&
          !isError &&
          mergedProducts.map((item) => {
            const imageName = getFirstImage(item.productImages);

            return (
              <ProductCard
                key={`${item._type}-${item.id}`}
                id={item.id}
                title={item.productName}
                price={item.productPrice}
                discountPercent={item.discountPercent}
                image={
                  imageName
                    ? `${import.meta.env.VITE_API_URL}/uploads/${imageName}`
                    : "/no-image.png"
                }
              />
            );
          })}
      </div>
    </div>
  );
};

export default BrandProducts;

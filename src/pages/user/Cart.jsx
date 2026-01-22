import { useEffect, useRef, useState } from "react";
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMyCart,
  updateCartItem,
  deleteCartItem,
} from "../../store/cartSlice";
import { STATUSES } from "../../global/misc/statuses";

const Cart = () => {
  const dispatch = useDispatch();

  /* ================= REDUX STATE ================= */
  const { items = [], subtotal = 0, status } = useSelector(
    (state) => state.cart
  );

  /* ================= LOCAL STATE ================= */
  const [loadingItemId, setLoadingItemId] = useState(null);
  const debounceRef = useRef(null);

  /* ================= FETCH CART ================= */
  useEffect(() => {
    dispatch(fetchMyCart());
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

  /* ================= UPDATE QUANTITY ================= */
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setLoadingItemId(productId);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      await dispatch(updateCartItem(productId, quantity));
      setLoadingItemId(null);
    }, 300);
  };

  /* ================= REMOVE ITEM ================= */
  const removeItem = async (productId) => {
    setLoadingItemId(productId);
    await dispatch(deleteCartItem(productId));
    setLoadingItemId(null);
  };

  /* ================= LOADING STATE ================= */
  if (status === STATUSES.LOADING && items.length === 0) {
    return (
      <div className="p-20 text-center text-gray-500">
        Loading your cart...
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] pt-20">
      <h1 className="mb-10 text-center text-2xl font-bold">
        Shopping Cart
      </h1>

      <div className="mx-auto max-w-6xl px-6 md:flex md:gap-6">
        {/* ================= CART ITEMS ================= */}
        <div className="md:w-2/3">
          {items.length === 0 && (
            <p className="text-center text-gray-500">
              Your cart is empty
            </p>
          )}

          {items.map((item) => {
            const imageName = getFirstImage(
              item.product?.productImages
            );

            const isLoading =
              loadingItemId === item.productId;

            return (
              <div
                key={item.id}
                className="mb-6 rounded-lg bg-white p-6 shadow-sm sm:flex"
              >
                {/* IMAGE */}
                <img
                  src={
                    imageName
                      ? `${import.meta.env.VITE_API_URL}/uploads/${imageName}`
                      : "/no-image.png"
                  }
                  alt={item.product?.productName}
                  className="w-full sm:w-40 h-40 rounded-lg object-cover"
                />

                {/* CONTENT */}
                <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
                  {/* PRODUCT INFO */}
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold">
                      {item.product?.productName}
                    </h2>

                    <p className="text-xs text-gray-500">
                      Category:{" "}
                      {item.product?.category?.categoryName}
                    </p>

                    <p className="text-xs text-gray-600 line-clamp-2 max-w-sm">
                      {item.product?.productDescription}
                    </p>

                    <p className="text-sm font-medium">
                      Rs{" "}
                      {Number(
                        item.product?.productPrice
                      ).toFixed(2)}{" "}
                      / item
                    </p>
                  </div>

                  {/* ACTIONS */}
                  <div className="mt-4 sm:mt-0 sm:space-y-6">
                    {/* QUANTITY */}
                    <div className="flex items-center">
                      <button
                        disabled={isLoading || item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity - 1
                          )
                        }
                        className="px-3 py-1 bg-gray-100 rounded-l disabled:opacity-50"
                      >
                        −
                      </button>

                      <span className="w-10 text-center border py-1">
                        {item.quantity}
                      </span>

                      <button
                        disabled={isLoading}
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity + 1
                          )
                        }
                        className="px-3 py-1 bg-gray-100 rounded-r disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>

                    {/* PRICE + DELETE */}
                    <div className="flex items-center gap-4">
                      <p className="font-semibold">
                        Rs{" "}
                        {(
                          Number(
                            item.product?.productPrice
                          ) * item.quantity
                        ).toFixed(2)}
                      </p>

                      <MdDelete
                        size={20}
                        onClick={() =>
                          !isLoading &&
                          removeItem(item.productId)
                        }
                        className={`${
                          isLoading
                            ? "text-gray-300"
                            : "text-red-500 cursor-pointer hover:text-red-600"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= SUMMARY ================= */}
        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-sm h-fit">
          <div className="flex justify-between mb-2">
            <span>Total Items</span>
            <span>
              {items.reduce(
                (sum, i) => sum + i.quantity,
                0
              )}
            </span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>
              Rs {Number(subtotal).toFixed(2)}
            </span>
          </div>

          <button className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

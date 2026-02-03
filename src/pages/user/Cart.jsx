import { useEffect, useRef, useState } from "react";
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMyCart,
  updateCartItem,
  deleteCartItem,
} from "../../store/cartSlice";
import { STATUSES } from "../../global/misc/statuses";
import CheckoutModal from "../../components/cart/CheckoutModal";

const Cart = () => {
  const dispatch = useDispatch();
  const {
    items = [],
    subtotal = 0,
    status: cartStatus,
  } = useSelector((state) => state.cart);

  const [loadingItemId, setLoadingItemId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debounceRef = useRef(null);

  useEffect(() => {
    dispatch(fetchMyCart());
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

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setLoadingItemId(productId);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      await dispatch(updateCartItem(productId, quantity));
      setLoadingItemId(null);
    }, 300);
  };

  const removeItem = async (productId) => {
    setLoadingItemId(productId);
    await dispatch(deleteCartItem(productId));
    setLoadingItemId(null);
  };

  if (cartStatus === STATUSES.LOADING && items.length === 0) {
    return (
      <div className="p-20 text-center text-gray-500">Loading your cart...</div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] pt-20">
      <h1 className="mb-10 text-center text-2xl font-bold">Shopping Cart</h1>

      <div className="mx-auto max-w-6xl px-6 md:flex md:gap-6">
        <div className="md:w-2/3">
          {items.length === 0 && (
            <p className="text-center text-gray-500">Your cart is empty</p>
          )}

          {items.map((item) => {
            const imageName = getFirstImage(item.product?.productImages);
            const isLoading = loadingItemId === item.productId;

            return (
              <div
                key={item.id}
                className="mb-6 rounded-lg bg-white p-6 shadow-sm sm:flex"
              >
                <img
                  src={
                    imageName
                      ? `${import.meta.env.VITE_API_URL}/uploads/${imageName}`
                      : "/no-image.png"
                  }
                  alt={item.product?.productName}
                  className="w-full sm:w-40 h-40 rounded-lg object-cover"
                />

                <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
                  <div className="space-y-1">
                    <h2 className="text-lg font-semibold">
                      {item.product?.productName}
                    </h2>

                    <p className="text-xs text-gray-500">
                      Category: {item.product?.category?.categoryName}
                    </p>

                    <p className="text-xs text-gray-600 line-clamp-2 max-w-sm">
                      {item.product?.productDescription}
                    </p>

                    <p className="text-sm font-medium">
                      Rs {Number(item.product?.productPrice).toFixed(2)} / item
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-0 sm:space-y-6">
                    <div className="flex items-center">
                      <button
                        disabled={isLoading || item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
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
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-3 py-1 bg-gray-100 rounded-r disabled:opacity-50"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="font-semibold">
                        Rs{" "}
                        {(
                          Number(item.product?.productPrice) * item.quantity
                        ).toFixed(2)}
                      </p>

                      <MdDelete
                        size={20}
                        onClick={() => !isLoading && removeItem(item.productId)}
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

        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-sm h-fit space-y-4">
          <div className="flex justify-between font-bold text-lg">
            <span>Total Items</span>
            <span>{items.reduce((sum, i) => sum + i.quantity, 0)}</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>Rs {Number(subtotal).toFixed(2)}</span>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            disabled={items.length === 0}
            className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>

      {isModalOpen && (
        <CheckoutModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          cartItems={items}
          subtotal={subtotal}
        />
      )}
    </div>
  );
};

export default Cart;

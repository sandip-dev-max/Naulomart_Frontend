import { useState } from "react";
import { useDispatch } from "react-redux";
import { createOrder } from "../../store/orderSlice";
import { toast } from "react-hot-toast";

const CheckoutModal = ({ isOpen, onClose, cartItems, subtotal }) => {
  const dispatch = useDispatch();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!phoneNumber || !shippingAddress) {
      toast.error("Please fill phone number and shipping address");
      return;
    }

    setLoading(true);

    const orderData = {
      phoneNumber,
      shippingAddress,
      totalAmount: subtotal,
      paymentDetails: { paymentMethod },
      items: cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        bestDealsId: item.bestDealId ?? null,
      })),
    };

    try {
      await dispatch(createOrder(orderData));
      toast.success("Order placed successfully 🎉");
      onClose();
    } catch (err) {
      toast.error(err || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/45 bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ×
        </button>

        <h2 className="text-xl font-bold mb-4">Checkout</h2>

        <div className="flex flex-col space-y-3">
          <input
            type="text"
            placeholder="Phone Number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Shipping Address"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            className="border p-2 rounded"
          />
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Khalti">Khalti</option>
          </select>
        </div>

        <div className="flex justify-between font-bold text-lg mt-4">
          <span>Total</span>
          <span>Rs {subtotal.toFixed(2)}</span>
        </div>

        <button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </div>
  );
};

export default CheckoutModal;

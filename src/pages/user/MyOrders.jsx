import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyOrders, cancelMyOrder } from "../../store/orderSlice";
import { STATUSES } from "../../global/misc/statuses";
import { toast, Toaster } from "react-hot-toast";

const MyOrders = () => {
  const dispatch = useDispatch();
  const { myOrders, status } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const handleCancel = async (orderId) => {
    try {
      await dispatch(cancelMyOrder(orderId));
      toast.success("Order cancelled successfully");
    } catch (err) {
      toast.error(err?.message || "Failed to cancel order");
    }
  };

  if (status === STATUSES.LOADING) {
    return <p className="pt-24 text-center">Loading orders...</p>;
  }

  if (!myOrders.length) {
    return <p className="pt-24 text-center">No orders found</p>;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#fefee3] pt-20 px-6">
      <Toaster position="top-right" />

      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {myOrders.map((order) => {
          const canCancel = order.orderStatus?.toLowerCase() === "pending";

          return (
            <div
              key={order.id}
              className="border rounded-lg bg-white p-4 shadow"
            >
              <div className="flex justify-between mb-3">
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="space-y-2">
                {order.orderDetails?.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>
                      {item.product?.productName} × {item.quantity}
                    </span>
                    <span>Rs. {item.priceAtPurchase * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div className="text-sm space-y-1">
                  <p>
                    <b>Payment:</b> {order.payment?.paymentMethod || "—"}
                  </p>
                  <p>
                    <b>Status:</b>{" "}
                    <span
                      className={
                        order.payment?.paymentStatus === "Paid"
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {order.payment?.paymentStatus || "Unpaid"}
                    </span>
                  </p>
                  <p>
                    <b>Order Status:</b>{" "}
                    <span
                      className={
                        canCancel
                          ? "text-yellow-600"
                          : order.orderStatus?.toLowerCase() === "cancelled"
                            ? "text-red-600"
                            : "text-green-600"
                      }
                    >
                      {order.orderStatus}
                    </span>
                  </p>
                </div>

                {canCancel && (
                  <button
                    onClick={() => handleCancel(order.id)}
                    disabled={status === STATUSES.LOADING}
                    className="px-4 py-1.5 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div className="mt-3 text-right font-semibold">
                Total: Rs. {order.totalAmount}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;

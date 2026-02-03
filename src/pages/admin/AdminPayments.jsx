import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOrdersForMyProducts,
  updatePaymentStatus,
  deleteOrder,
} from "../../store/orderSlice";
import { STATUSES } from "../../global/misc/statuses";
import { toast, Toaster } from "react-hot-toast";

const AdminPayments = () => {
  const dispatch = useDispatch();

  // Use the myProductOrders slice of state
  const { myProductOrders, status } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrdersForMyProducts());
  }, [dispatch]);

  const handlePaymentUpdate = async (id, newStatus) => {
    try {
      // newStatus is expected to be lowercase 'paid' or 'unpaid'
      await dispatch(updatePaymentStatus(id, newStatus));
      toast.success("Payment status updated");
      // Refresh orders after update
      dispatch(fetchOrdersForMyProducts());
    } catch {
      toast.error("Failed to update payment status");
    }
  };

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteOrder(id));
      toast.success("Order deleted successfully");
      // Refresh orders after deletion
      dispatch(fetchOrdersForMyProducts());
    } catch {
      toast.error("Failed to delete order");
    }
  };

  if (status === STATUSES.LOADING) {
    return (
      <p className="p-10 text-center text-gray-600">
        Loading payments...
      </p>
    );
  }

  if (!myProductOrders.length) {
    return (
      <p className="p-10 text-center text-gray-500">
        No payments found.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Toaster for toast notifications */}
      <Toaster position="top-right" />

      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
        Payments Management
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left text-sm font-semibold">Product</th>
              <th className="p-3 border text-left text-sm font-semibold">Method</th>
              <th className="p-3 border text-left text-sm font-semibold">Status</th>
              <th className="p-3 border text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {myProductOrders.map((order) => {
              // Normalize status to lowercase for internal use
              const paymentStatusRaw = order.payment?.paymentStatus || "unpaid";
              const paymentStatus = paymentStatusRaw.toLowerCase();

              return (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="p-3 border text-sm text-gray-800">
                    {order.orderDetails?.[0]?.product?.productName || "—"}
                  </td>

                  <td className="p-3 border text-sm text-gray-800">
                    {order.payment?.paymentMethod || "—"}
                  </td>

                  <td className="p-3 border">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        paymentStatus === "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}
                    </span>
                  </td>

                  <td className="p-3 border">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <select
                        value={paymentStatus}
                        onChange={(e) =>
                          handlePaymentUpdate(order.id, e.target.value)
                        }
                        disabled={status === STATUSES.LOADING}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                      </select>

                      <button
                        onClick={() => handleDelete(order.id)}
                        disabled={status === STATUSES.LOADING}
                        className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPayments;

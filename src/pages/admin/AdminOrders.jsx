import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchOrdersForMyProducts,
  updateOrderStatus,
  deleteOrder,
} from "../../store/orderSlice";
import { STATUSES } from "../../global/misc/statuses";
import { toast, Toaster } from "react-hot-toast";

const AdminOrders = () => {
  const dispatch = useDispatch();
  const { myProductOrders, status } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchOrdersForMyProducts());
  }, [dispatch]);

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteOrder(id));
      toast.success("Order deleted successfully");
      dispatch(fetchOrdersForMyProducts());
    } catch (err) {
      toast.error(err?.message || "Failed to delete order");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await dispatch(updateOrderStatus(id, newStatus));
      toast.success("Order status updated");
      dispatch(fetchOrdersForMyProducts());
    } catch (err) {
      toast.error(err?.message || "Failed to update order status");
    }
  };

  if (status === STATUSES.LOADING) {
    return <p className="p-10 text-center text-gray-600">Loading orders...</p>;
  }

  if (!myProductOrders.length) {
    return <p className="p-10 text-center text-gray-500">No orders found.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <Toaster position="top-right" />

      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
        All Orders
      </h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border text-left text-sm font-semibold">
                User
              </th>
              <th className="p-3 border text-left text-sm font-semibold">
                Email
              </th>
              <th className="p-3 border text-left text-sm font-semibold">
                Total
              </th>
              <th className="p-3 border text-left text-sm font-semibold">
                Status
              </th>
              <th className="p-3 border text-left text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {myProductOrders.map((order) => {
              const statusLower = order.orderStatus?.toLowerCase();

              return (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="p-3 border text-sm">
                    {order.user?.name || "Unknown"}
                  </td>
                  <td className="p-3 border text-sm">
                    {order.user?.email || "Unknown"}
                  </td>
                  <td className="p-3 border text-sm">
                    Rs {Number(order.totalAmount).toFixed(2)}
                  </td>
                  <td className="p-3 border">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${
                          statusLower === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : statusLower === "cancelled"
                              ? "bg-red-100 text-red-700"
                              : statusLower === "delivered"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                        }`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="p-3 border">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        disabled={status === STATUSES.LOADING}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Preparation">Preparation</option>
                        <option value="Ontheway">Ontheway</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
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

export default AdminOrders;

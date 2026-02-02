import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminDashboard } from "../../store/admin/adminDashboardSlice";
import { STATUSES } from "../../global/misc/statuses";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { stats, status, error } = useSelector(
    (state) => state.adminDashboard
  );

  useEffect(() => {
    dispatch(fetchAdminDashboard());
  }, [dispatch]);

  if (status === STATUSES.LOADING) {
    return <div className="p-10 text-xl">Loading dashboard...</div>;
  }

  if (status === STATUSES.ERROR) {
    return <div className="p-10 text-red-500">{error}</div>;
  }

  if (!stats) return null;

  const cards = [
    { title: "Users", value: stats.totalUsers },
    { title: "Products", value: stats.totalProducts },
    { title: "Orders", value: stats.totalOrders },
    { title: "Best Deals", value: stats.totalBestDeals },
    { title: "Revenue", value: `₹ ${stats.totalRevenue}` },
  ];

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-white shadow-md rounded-xl p-6 text-center"
          >
            <p className="text-gray-500">{card.title}</p>
            <h2 className="text-2xl font-bold mt-2">{card.value}</h2>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>

        {stats.recentOrders && stats.recentOrders.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2 text-left">Order ID</th>
                <th className="text-left">User</th>
                <th className="text-left">Amount</th>
                <th className="text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="py-2">{order.id}</td>
                  <td>{order.userId}</td>
                  <td>₹ {order.totalAmount}</td>
                  <td className="capitalize">{order.orderStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No recent orders available.</p>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

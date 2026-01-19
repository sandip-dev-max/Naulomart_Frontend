import React from "react";
import {
  FaUsers,
  FaShoppingCart,
  FaBoxOpen,
  FaDollarSign,
} from "react-icons/fa";

const stats = [
  {
    title: "Total Users",
    value: "12,540",
    icon: FaUsers,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Orders",
    value: "3,280",
    icon: FaShoppingCart,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Total Products",
    value: "1,150",
    icon: FaBoxOpen,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Revenue",
    value: "$248,900",
    icon: FaDollarSign,
    color: "bg-yellow-100 text-yellow-600",
  },
];

const AdminDashboard = () => {
  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          E-commerce Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Store overview & performance summary
        </p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-xl shadow p-5 flex items-center gap-4"
          >
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-full ${item.color}`}
            >
              <item.icon size={24} />
            </div>

            <div>
              <p className="text-sm text-gray-500">{item.title}</p>
              <h3 className="text-2xl font-bold text-gray-800">
                {item.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* RECENT ORDERS */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Orders
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b text-gray-500">
                <tr>
                  <th className="text-left py-2">Order ID</th>
                  <th className="text-left py-2">Customer</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-right py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    id: "#ORD1021",
                    customer: "John Doe",
                    status: "Paid",
                    amount: "$120",
                  },
                  {
                    id: "#ORD1020",
                    customer: "Sarah Lee",
                    status: "Pending",
                    amount: "$89",
                  },
                  {
                    id: "#ORD1019",
                    customer: "Mike Ross",
                    status: "Shipped",
                    amount: "$340",
                  },
                ].map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-2">{order.id}</td>
                    <td>{order.customer}</td>
                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          order.status === "Paid"
                            ? "bg-green-100 text-green-600"
                            : order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="text-right font-medium">
                      {order.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* STORE ACTIVITY */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Store Activity
          </h2>

          <ul className="space-y-4 text-sm">
            <li className="flex justify-between">
              <span>New user registered</span>
              <span className="text-gray-400">5 min ago</span>
            </li>
            <li className="flex justify-between">
              <span>Order #ORD1021 placed</span>
              <span className="text-gray-400">15 min ago</span>
            </li>
            <li className="flex justify-between">
              <span>Product added</span>
              <span className="text-gray-400">1 hour ago</span>
            </li>
            <li className="flex justify-between">
              <span>Payment received</span>
              <span className="text-gray-400">Today</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

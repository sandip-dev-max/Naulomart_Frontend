import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layout/maninLayout";
import Home from "../pages/user/Home";
import BecomeaSeller from "../pages/user/BecomeaSeller";
import Delivery from "../pages/user/Delivery";
import Cart from "../pages/user/Cart";
import UserProfile from "../pages/pages/profile/UserProfile";
import BrandProducts from "../pages/brand/BrandProducts";
import Search from "../pages/user/Search";

import AdminRoute from "./AdminRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminOrders from "../pages/admin/AdminOrders";
import PostProducts from "../pages/admin/PostProducts";

import SuperAdminRoute from "./SuperAdminRoute";
import Admins from "../pages/admin/Admins";
import AdminProfile from "../pages/admin/AdminProfile";
import SignUp from "../components/auth/SignUp";
import Categories from "../pages/admin/Categories";
import BestDeals from "../pages/admin/BestDeals";
import AdminPayments from "../pages/admin/AdminPayments";
import MyOrders from "../pages/user/MyOrders";
import PostBrand from "../pages/admin/PostBrand";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "become-seller", element: <BecomeaSeller /> },
      { path: "delivery", element: <Delivery /> },
      { path: "cart", element: <Cart /> },
      { path: "profile", element: <UserProfile /> },
      { path: "/brand/:brandName", element: <BrandProducts /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/search", element: <Search /> },
      { path: "my-orders", element: <MyOrders /> },
    ],
  },

  {
    path: "/admin",
    element: <AdminRoute />,
    children: [
      { index: true, element: <AdminProducts /> },
      { path: "dashboard", element: <AdminDashboard /> },
      { path: "products", element: <AdminProducts /> },
      { path: "orders", element: <AdminOrders /> },
      { path: "postproducts", element: <PostProducts /> },
      { path: "categories", element: <Categories /> },
      { path: "payments", element: <AdminPayments /> },
      { path: "brand", element: <PostBrand /> },

      {
        element: <SuperAdminRoute />,
        children: [
          { path: "admins", element: <Admins /> },
          { path: ":id", element: <AdminProfile /> },
          { path: "best-deals", element: <BestDeals /> },
        ],
      },
    ],
  },
]);

import { createBrowserRouter } from "react-router-dom";

/* ================= USER ================= */
import MainLayout from "../layout/maninLayout";
import Home from "../pages/user/Home";
import BecomeaSeller from "../pages/user/BecomeaSeller";
import Whatsnew from "../pages/user/Whatsnew";
import Delivery from "../pages/user/Delivery";
import Cart from "../pages/user/Cart";
import Wishlist from "../pages/user/Wishlist";
import UserProfile from "../pages/pages/profile/UserProfile";
import BrandProducts from "../pages/brand/BrandProducts";

/* ================= ADMIN ================= */
import AdminRoute from "./AdminRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProducts from "../pages/admin/AdminProducts";
import AdminOrders from "../pages/admin/AdminOrders";

/* ================= SUPER ADMIN ================= */
import SuperAdminRoute from "./SuperAdminRoute";
import CreateAdmin from "../pages/admin/CreateAdmin";
import Admins from "../pages/admin/Admins";
import AdminProfile from "../pages/admin/AdminProfile";
import SignUp from "../components/auth/SignUp";


export const router = createBrowserRouter([
  /* ================= USER ROUTES ================= */
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "become-seller", element: <BecomeaSeller /> },
      { path: "whats-new", element: <Whatsnew /> },
      { path: "delivery", element: <Delivery /> },
      { path: "cart", element: <Cart /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "profile", element: <UserProfile /> },
      { path: "/brand/:brandName", element: <BrandProducts /> },
      { path: "/signup", element: <SignUp /> }
    ],
  },

  /* ================= ADMIN ROUTES ================= */
  {
    path: "/admin",
    element: <AdminRoute />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "products", element: <AdminProducts /> },
      { path: "orders", element: <AdminOrders /> },

      /* ========== SUPER ADMIN ONLY ========== */
      {
        element: <SuperAdminRoute />,
        children: [
          { path: "create-admin", element: <CreateAdmin /> },
          { path: "admins", element: <Admins /> },
          { path: ":id", element: <AdminProfile /> },
        ],
      },
    ],
  },
]);

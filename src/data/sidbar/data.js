import { MdDashboard, MdAdminPanelSettings } from "react-icons/md";
import { FaProductHunt, FaShoppingCart, FaBoxOpen, FaTags, FaDollarSign, FaSignOutAlt } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";

export const menuItems = [
  {
    title: "Menubar",
    items: [
      {
        icon: MdDashboard,
        label: "Dashboard",
        path: "/admin",
        visible: ["admin", "superadmin"],
      },
      {
        icon: FaBoxOpen,
        label: "Products",
        path: "/admin/products",
        visible: ["admin", "superadmin"],
      },
      {
        icon: FaProductHunt,
        label: "Brands",
        path: "/admin/brand",
        visible: ["admin", "superadmin"],
      },
      {
        icon: FaShoppingCart,
        label: "Orders",
        path: "/admin/orders",
        visible: ["admin", "superadmin"],
      },
      {
        icon: FaProductHunt,
        label: "Post Products",
        path: "/admin/postproducts",
        visible: ["admin", "superadmin"],
      },
      {
        icon: AiFillProduct,
        label: "Best Deals",
        path: "/admin/best-deals",
        visible: ["superadmin"],
      },
      {
        icon: FaTags,
        label: "Categories",
        path: "/admin/categories",
        visible: ["admin", "superadmin"],
      },
      {
        icon: FaDollarSign,
        label: "Payments",
        path: "/admin/payments",
        visible: ["admin", "superadmin"],
      },            
      {
        icon: MdAdminPanelSettings,
        label: "Admins",
        path: "/admin/admins",
        visible: ["superadmin"],
      }
    ],
  },
];

export const logoutItems = [
  {
    title: "Logout",
    items: [
      {
        icon: FaSignOutAlt,
        label: "Logout",
        action: "logout",
        visible: ["admin", "superadmin"],
      },
    ],
  },
];

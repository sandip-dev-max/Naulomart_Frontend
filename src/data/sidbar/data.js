import { MdDashboard, MdAdminPanelSettings } from "react-icons/md";
import { FaProductHunt, FaShoppingCart, FaBoxOpen, FaTags, FaDollarSign, FaSignOutAlt } from "react-icons/fa";
import { LuShieldPlus } from "react-icons/lu";
import { HiClipboardList } from "react-icons/hi";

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
        icon: HiClipboardList,
        label: "Reports",
        path: "/admin/reports",
        visible: ["admin", "superadmin"],
      },
      {
        icon: LuShieldPlus,
        label: "Create Admin",
        path: "/admin/create-admin",
        visible: ["superadmin"],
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

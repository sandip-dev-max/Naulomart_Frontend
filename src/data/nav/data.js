export const NavData = [
  {
    id: 1,
    title: "Become a Seller",
    path: "/become-seller",
    visible: ["guest", "user", "admin", "superadmin"],
  },
  {
    id: 2,
    title: "Delivery",
    path: "/delivery",
    visible: ["guest", "user", "admin", "superadmin"],
  },
  {
    id: 3,
    title: "Admin Panel",
    path: "/admin",
    visible: ["admin", "superadmin"],
  },
  {
    id: 4,
    title: "My Orders",
    path: "/my-orders",
    visible: ["user", "admin", "superadmin"],
  }
];


export const accountData = [
  {
    id: 1,
    title: "Profile",
    path: "/profile",
    visible: ["guest", "user", "admin", "superadmin"],
  },
  {
    id: 2,
    title: "Logout",
    path: "/logout",
    visible: ["guest", "user", "admin", "superadmin"],
  }
]
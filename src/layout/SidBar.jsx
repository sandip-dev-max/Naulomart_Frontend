import { Link, useNavigate } from "react-router-dom";
import { logoutItems, menuItems } from "../data/sidbar/data";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../store/authSlice";
import toast from "react-hot-toast";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const role = useSelector((state) => state.auth.data?.role);

  const handleLogout = () => {
    dispatch(logOut());
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="text-sm flex flex-col h-full">
      {/* ================= MAIN MENU ================= */}
      <div className="flex-1 overflow-auto">
        {menuItems.map((group) => (
          <div key={group.title}>
            <ul className="flex flex-col gap-2">
              {group.items
                .filter((item) => item.visible?.includes(role))
                .map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="flex items-center justify-center lg:justify-start gap-4
                      py-2 rounded-md md:px-2
                      hover:bg-sky-100 hover:text-sky-600"
                  >
                    <item.icon />
                    <span className="hidden lg:block">{item.label}</span>
                  </Link>
                ))}
            </ul>
          </div>
        ))}
      </div>

      {/* ================= LOGOUT ================= */}
      <div className="mt-auto pt-2">
        {logoutItems.map((group) => (
          <div key={group.title}>
            <ul>
              {group.items
                .filter((item) => item.visible?.includes(role))
                .map((item) => (
                  <button
                    key={item.label}
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center lg:justify-start gap-4
                      py-2 rounded-md md:px-2
                      hover:bg-red-100 hover:text-red-600"
                  >
                    <item.icon />
                    <span className="hidden lg:block">{item.label}</span>
                  </button>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;

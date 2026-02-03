import { Link, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "../layout/SidBar";

const AdminRoute = () => {
  const { token, data } = useSelector((state) => state.auth);

  // Redirect if not logged in
  if (!token) return <Navigate to="/" />;

  // Redirect if user is not admin or superadmin
  if (data?.role !== "admin" && data?.role !== "superadmin") {
    return <Navigate to="/" />;
  }

  return (
    <div className="h-screen flex">
      {/* Sidebar */}
      <aside className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4 bg-[#E5E7EB] flex flex-col">
        <Link
          to="/"
          className="flex w-full items-center justify-center lg:justify-start gap-2"
        >
          {/* Logo for large screens */}
          <img
            src="/logo1.png"
            alt="Naulo Mart Logo"
            className="hidden lg:flex h-20 ml-4"
          />

          {/* Logo for small screens */}
          <img
            src="/naulo mart cart.png"
            alt="Naulo Mart Cart Logo"
            className="flex lg:hidden h-20 w-20  object-cover"
          />
        </Link>

        <div className="mt-4 flex-1 min-h-0">
          <Sidebar />
        </div>
      </aside>

      {/* Main content */}
      <main className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] overflow-auto flex flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminRoute;

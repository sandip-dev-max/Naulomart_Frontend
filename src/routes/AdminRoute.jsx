import { Link, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "../layout/SidBar";


const AdminRoute = () => {
  const { token, data } = useSelector((state) => state.auth);

  if (!token) return <Navigate to="/" />;

  if (data?.role !== "admin" && data?.role !== "superadmin") {
    return <Navigate to="/" />;
  }

  return (
    <div className="h-screen flex">
      {/* Left (sidebar) */}
      <div className="w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4 bg-[#E5E7EB] flex flex-col">
        <Link
          to="/"
          className="flex items-center justify-center lg:justify-start gap-2"
        >
          <img src="/logo1.png" alt="logo" className="h-20 ml-4" />
        </Link>

        <div className="mt-4 flex-1 min-h-0">
          <Sidebar />
        </div>
      </div>

      {/* Right */}
      <div className="w-[86%] md:w-[92%] lg:w-[84%] xl:w-[86%] overflow-auto flex flex-col">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminRoute;

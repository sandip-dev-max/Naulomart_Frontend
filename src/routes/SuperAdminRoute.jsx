import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const SuperAdminRoute = () => {
  const token = useSelector((state) => state.auth.token);
  const role = useSelector((state) => state.auth.data?.role);

  if (!token) return <Navigate to="/" replace />;

  if (role !== "superadmin") {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
};

export default SuperAdminRoute;

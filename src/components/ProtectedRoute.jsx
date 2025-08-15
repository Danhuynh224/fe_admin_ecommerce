import { useContext } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";
import useAuthRole from "../hooks/useAuthRole";

function ProtectedRoute() {
  const { isAuthenticated } = useContext(AuthContext);
  const role = useAuthRole(); // lấy role từ token
  const { pathname } = useLocation();

  // Nếu user chưa xác định (role null) nhưng đã auth, chờ một chút
  if (isAuthenticated() && role === null) return null;

  if (!isAuthenticated())
    return <Navigate to="/login" replace state={{ from: pathname }} />;

  if (isAuthenticated() && pathname === "/login")
    return <Navigate to="/" replace />;

  const isSupplierManager = role === "ROLE_SUPPLIER_MANAGER";
  const isAllowedRoute = ["/", "/seller"].includes(pathname);

  if (
    (isSupplierManager && !isAllowedRoute) ||
    (pathname === "/seller" && !isSupplierManager)
  ) {
    toast.error("Bạn không có quyền truy cập trang này!", {
      position: "top-right",
      autoClose: 2500,
    });
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;

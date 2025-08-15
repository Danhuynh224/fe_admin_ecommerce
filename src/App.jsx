import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Auth/Login";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import AccountantUsers from "./pages/Accountant/AccountantUsers";
import LegalUsers from "./pages/Legal/LegalUsers";
import SellerManagerUsers from "./pages/SellerManager/SellerManagerUsers";
import ProductManagerUsers from "./pages/ProductManager/ProductManagerUsers";
import OperationsUsers from "./pages/OperationsManager/OperationsUsers";
import MarketingUsers from "./pages/Marketing/MarketingUsers";
import BuyerManagerUsers from "./pages/BuyerManager/BuyerManagerUsers";
import CustomerServiceUsers from "./pages/CustomerService/CustomerServiceUsers";
import { AuthProvider } from "./context/AuthProvider";
import { ToastContainer } from "react-toastify";
import SellerManager from "./pages/Seller/SellerManager";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/accountant" element={<AccountantUsers />} />
              <Route path="/legal" element={<LegalUsers />} />
              <Route path="/seller-manager" element={<SellerManagerUsers />} />
              <Route
                path="/product-manager"
                element={<ProductManagerUsers />}
              />
              <Route path="/operations" element={<OperationsUsers />} />
              <Route path="/marketing" element={<MarketingUsers />} />
              <Route path="/buyer-manager" element={<BuyerManagerUsers />} />
              <Route
                path="/customer-service"
                element={<CustomerServiceUsers />}
              />
              <Route path="/seller" element={<SellerManager />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
      {/* Toast container */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;

import React, { useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  Users,
  ChevronLeft,
  Settings,
  LogOut,
  Search,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import usePingUserActivity from "../../hooks/usePingUserActivity";
import useAuthInfo from "../../hooks/useAuthInfo";
import { AuthContext } from "../../context/AuthContext";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isStaffMenuOpen, setIsStaffMenuOpen] = useState(false);
  const { logout } = useContext(AuthContext);
  const authInfo = useAuthInfo(); // Lấy thông tin người dùng
  usePingUserActivity(); // Giữ phiên hoạt động

  const staffMenuItems = [
    { path: "/accountant", label: "Kế toán" },
    { path: "/legal", label: "Pháp lý", badge: null },
    { path: "/seller-manager", label: "Quản lý nhà bán hàng" },
    { path: "/product-manager", label: "Quản lý sản phẩm", badge: null },
    { path: "/operations", label: "Quản lý vận hành" },
    { path: "/marketing", label: "Marketing", badge: null },
    { path: "/buyer-manager", label: "Quản lý người mua" },
    { path: "/customer-service", label: "CSKH" },
  ];

  const toggleStaffMenu = () => {
    setIsStaffMenuOpen(!isStaffMenuOpen);
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-20" : "w-72"
      } bg-white border-r border-gray-100 text-gray-900 h-screen flex flex-col transition-all duration-300 ease-in-out shadow-sm relative`}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                E-Commerce
              </h1>
              <p className="text-gray-500 text-sm mt-1">Admin Panel</p>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ${
              isCollapsed ? "rotate-180" : ""
            }`}
          >
            <ChevronLeft size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <div className="px-6 py-4">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="w-full bg-white text-gray-900 placeholder-gray-400 pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-6 py-4 overflow-y-auto">
        <div className="space-y-2">
          {/* Dashboard */}
          <NavLink
            to="/"
            className={({ isActive }) =>
              `w-full group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-blue-50 text-blue-700 border-l-4 border-blue-500"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Home
                  size={20}
                  className={`${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-500 group-hover:text-gray-900"
                  } transition-colors flex-shrink-0`}
                />
                {!isCollapsed && (
                  <span className="font-semibold text-base truncate flex-1 text-left">
                    Dashboard
                  </span>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                    Dashboard
                  </div>
                )}
              </>
            )}
          </NavLink>

          {/* Staff Menu */}
          <div>
            <button
              onClick={toggleStaffMenu}
              className={`w-full group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                staffMenuItems.some(
                  (item) => window.location.pathname === item.path
                )
                  ? "bg-blue-50 text-blue-700 border-l-4 border-blue-500"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Users
                size={20}
                className={`${
                  staffMenuItems.some(
                    (item) => window.location.pathname === item.path
                  )
                    ? "text-blue-600"
                    : "text-gray-500 group-hover:text-gray-900"
                } transition-colors flex-shrink-0`}
              />
              {!isCollapsed && (
                <>
                  <span className="font-semibold text-base truncate flex-1 text-left">
                    Nhân sự
                  </span>
                  {isStaffMenuOpen ? (
                    <ChevronDown size={16} className="text-gray-400" />
                  ) : (
                    <ChevronRight size={16} className="text-gray-400" />
                  )}
                </>
              )}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                  Nhân sự
                </div>
              )}
            </button>

            {/* Sub Menu Items */}
            {!isCollapsed && isStaffMenuOpen && (
              <div className="mt-2 ml-8 space-y-1">
                {staffMenuItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `w-full group relative flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
                        isActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="font-semibold text-sm truncate flex-1 text-left">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span
                            className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                              isActive
                                ? "bg-blue-200 text-blue-800"
                                : "bg-gray-200 text-gray-700"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-6 border-t border-gray-100 space-y-2">
        {/* Settings */}
        <button
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all group ${
            isCollapsed ? "justify-center" : ""
          }`}
        >
          <Settings size={20} className="flex-shrink-0 text-gray-500" />
          {!isCollapsed && (
            <span className="font-semibold text-base">Cài đặt</span>
          )}
          {isCollapsed && (
            <div className="absolute left-full ml-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
              Cài đặt
            </div>
          )}
        </button>

        {/* Profile Section */}
        {!isCollapsed && authInfo && (
          <div className="mt-4 p-4 bg-white rounded-lg border border-gray-100 hover:bg-gray-50 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {authInfo.username
                  ? authInfo.username.slice(0, 2).toUpperCase()
                  : "AD"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-semibold text-base truncate">
                  {authInfo.username || "Admin User"}
                </p>
                <p className="text-gray-500 text-sm truncate">
                  {authInfo.username || "admin@company.com"}
                </p>
              </div>
              <button
                onClick={logout}
                className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        )}

        {isCollapsed && (
          <button className="w-full flex justify-center py-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-xs">
              {authInfo && authInfo.username
                ? authInfo.username.slice(0, 2).toUpperCase()
                : "AD"}
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;

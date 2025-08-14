import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit2,
  Trash2,
  X,
  User,
  Mail,
  Lock,
} from "lucide-react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";

import { GetUserByRole, RegisterUser } from "../../service/api.admin.service";
import { getRoleLabel } from "../../constants/roleEnum";

const SellerManagerUsers = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Fetch seller managers from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await GetUserByRole("ROLE_SUPPLIER_MANAGER");
        setUsers(res);
        console.log("Fetched seller managers:", res);
      } catch (err) {
        toast.error("Không thể tải danh sách quản lý nhà bán hàng");
        console.error("Fetch users error:", err);
      }
    };
    fetchUsers();
  }, []);

  // Filter users based on search term
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form submission (create or update)
  const onSubmit = async (data) => {
    const toastId = toast.loading(
      editingUser ? "Đang cập nhật..." : "Đang thêm mới..."
    );
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        roleName: "ROLE_SUPPLIER_MANAGER",
      };

      if (editingUser) {
        setUsers(
          users.map((user) =>
            user.id === editingUser.id
              ? { ...payload, id: editingUser.id, role: editingUser.role }
              : user
          )
        );
        toast.update(toastId, {
          render: "Cập nhật tài khoản thành công!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
      } else {
        // Create new user
        const res = await RegisterUser(payload);
        setUsers([...users, { ...payload, id: res.id, role: res.role }]);
        toast.update(toastId, {
          render: "Thêm tài khoản thành công!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
      }

      reset({ name: "", email: "", password: "" });
      setShowForm(false);
      setEditingUser(null);
    } catch (err) {
      let message = editingUser
        ? "Cập nhật tài khoản thất bại!"
        : "Thêm tài khoản thất bại!";
      if (err?.response?.data?.message) {
        message = err.response.data.message;
      } else if (err.message === "Network Error") {
        message = "Không thể kết nối đến máy chủ.";
      }

      toast.update(toastId, {
        render: message,
        type: "error",
        isLoading: false,
        autoClose: 2500,
      });
      console.error("Create/Update error:", err);
    }
  };

  // Handle delete user
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa tài khoản này?")) {
      const toastId = toast.loading("Đang xóa...");
      try {
        // await API.delete(`/users/${id}`, {
        //   headers: {
        //     "X-Device-Id": localStorage.getItem("deviceId"),
        //     Authorization: `Bearer ${localStorage.getItem("token")}`,
        //   },
        // });
        setUsers(users.filter((user) => user.id !== id));
        toast.update(toastId, {
          render: "Xóa tài khoản thành công!",
          type: "success",
          isLoading: false,
          autoClose: 2000,
        });
      } catch (err) {
        toast.update(toastId, {
          render: "Xóa tài khoản thất bại!",
          type: "error",
          isLoading: false,
          autoClose: 2500,
        });
        console.error("Delete error:", err);
      }
    }
  };

  // Handle edit user
  const handleEdit = (user) => {
    setEditingUser(user);
    reset({
      name: user.name,
      email: user.email,
      password: user.password,
    });
    setShowForm(true);
  };

  // Handle view user
  const handleView = (user) => {
    setViewingUser(user);
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingUser(null);
    reset({ name: "", email: "", password: "" });
  };

  // Close view modal
  const handleCloseView = () => {
    setViewingUser(null);
  };

  // Open form for adding new user
  const handleAddNew = () => {
    setEditingUser(null);
    reset({ name: "", email: "", password: "" });
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Quản lý tài khoản Quản lý nhà bán hàng
              </h1>
              <p className="text-gray-600">
                Quản lý danh sách nhân viên quản lý nhà bán hàng và thông tin
                tài khoản
              </p>
            </div>
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-sm"
            >
              <Plus size={20} />
              Thêm tài khoản mới
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Danh sách tài khoản ({filteredUsers.length})
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thông tin tài khoản
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vai trò
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <User size={20} className="text-blue-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {getRoleLabel(user.role)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleView(user)}
                          className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Xem chi tiết"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => handleEdit(user)}
                          className="p-2 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Xóa"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <User size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">
                Không tìm thấy tài khoản nào
              </p>
              <p className="text-gray-400 text-sm">
                Thử thay đổi từ khóa tìm kiếm hoặc thêm tài khoản mới
              </p>
            </div>
          )}
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md border border-gray-200/50">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingUser ? "Chỉnh sửa tài khoản" : "Thêm tài khoản mới"}
                </h2>
                <button
                  onClick={handleCloseForm}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                autoComplete="off"
                className="p-6 space-y-6"
              >
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <User size={16} />
                    Tên
                  </label>
                  <input
                    {...register("name", {
                      required: "Tên là bắt buộc",
                      minLength: {
                        value: 3,
                        message: "Tên phải có ít nhất 3 ký tự",
                      },
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 ${
                      errors.name ? "border-red-300" : "border-gray-200"
                    }`}
                    placeholder="Nhập tên"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Mail size={16} />
                    Email
                  </label>
                  <input
                    {...register("email", {
                      required: "Email là bắt buộc",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Email không hợp lệ",
                      },
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 ${
                      errors.email ? "border-red-300" : "border-gray-200"
                    }`}
                    placeholder="Nhập địa chỉ email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <Lock size={16} />
                    Mật khẩu
                  </label>
                  <input
                    {...register("password", {
                      required: "Mật khẩu là bắt buộc",
                      minLength: {
                        value: 6,
                        message: "Mật khẩu phải có ít nhất 6 ký tự",
                      },
                    })}
                    type="password"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50/50 ${
                      errors.password ? "border-red-300" : "border-gray-200"
                    }`}
                    placeholder="Nhập mật khẩu"
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseForm}
                    className="flex-1 px-4 py-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-100 font-medium transition-all duration-200"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all duration-200"
                  >
                    {editingUser ? "Cập nhật" : "Thêm mới"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* View Modal */}
        {viewingUser && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md border border-gray-200/50">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">
                  Chi tiết tài khoản
                </h2>
                <button
                  onClick={handleCloseView}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <User size={32} className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {viewingUser.name}
                  </h3>
                  <p className="text-gray-600">{viewingUser.email}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <span className="text-gray-600">Vai trò:</span>
                    <span className="font-medium text-gray-900">
                      {getRoleLabel(viewingUser.role)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-gray-600">ID:</span>
                    <span className="font-medium text-gray-900">
                      #{viewingUser.id}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCloseView}
                  className="w-full mt-6 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-all duration-200"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerManagerUsers;

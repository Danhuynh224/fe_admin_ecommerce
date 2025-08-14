import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Shield, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import API from "../../service/api";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const {
    register: registerForgot,
    handleSubmit: handleSubmitForgot,
    formState: { errors: errorsForgot },
  } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    const toastId = toast.loading("Đang đăng nhập...");

    try {
      let deviceId = localStorage.getItem("deviceId");
      if (!deviceId) {
        deviceId = crypto.randomUUID();
        localStorage.setItem("deviceId", deviceId);
      }

      const res = await API.post("/auth/login", data, {
        headers: {
          "X-Device-Id": deviceId,
        },
        withCredentials: true,
      });

      const accessToken = res.data?.data?.accessToken;
      console.log("Access Token: ", accessToken);
      if (!accessToken)
        throw new Error("Không nhận được access token từ máy chủ.");

      localStorage.setItem("token", accessToken);
      localStorage.setItem("showEventNotification", "true");

      toast.update(toastId, {
        render: "Đăng nhập thành công!",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
      navigate("/");
    } catch (err) {
      let message = "Đăng nhập thất bại. Vui lòng kiểm tra email và mật khẩu.";
      console.log(message);
      if (err?.response?.data?.message) {
        message = err.response.data.message;
      } else if (err.message === "Network Error") {
        message = "Không thể kết nối đến máy chủ.";
      } else {
        message = err.message;
      }

      if (toast.isActive(toastId)) {
        toast.update(toastId, {
          render: message,
          type: "error",
          isLoading: false,
          autoClose: 2500,
        });
      } else {
        toast.error(message, { autoClose: 2500 });
      }
    }
  });

  const onForgotPasswordSubmit = handleSubmitForgot(async (data) => {
    const toastId = toast.loading("Đang gửi liên kết...");
    try {
      await API.post("/auth/forgot-password", { email: data.forgotEmail });
      toast.update(toastId, {
        render: "Liên kết đặt lại mật khẩu đã được gửi!",
        type: "success",
        isLoading: false,
        autoClose: 2000,
      });
      setShowForgotPassword(false);
    } catch (err) {
      const message =
        err.response?.data?.message || "Có lỗi xảy ra. Vui lòng thử lại.";
      if (toast.isActive(toastId)) {
        toast.update(toastId, {
          render: message,
          type: "error",
          isLoading: false,
          autoClose: 2500,
        });
      } else {
        toast.error(message, { autoClose: 2500 });
      }
    }
  });

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Đăng nhập</h1>
            <p className="text-gray-600 mt-2">Truy cập hệ thống quản trị</p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  {...register("email", {
                    required: "Email là bắt buộc",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Email không hợp lệ",
                    },
                  })}
                  placeholder="Nhập email"
                  autoComplete="email"
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                    errors.email ? "border-red-300" : "border-gray-300"
                  }`}
                />
              </div>
              {errors.email && (
                <p id="email-error" className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  {...register("password", {
                    required: "Mật khẩu là bắt buộc",
                    minLength: {
                      value: 6,
                      message: "Mật khẩu phải có ít nhất 6 ký tự",
                    },
                  })}
                  placeholder="Nhập mật khẩu"
                  autoComplete="current-password"
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className={`w-full pl-10 pr-12 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                    errors.password ? "border-red-300" : "border-gray-300"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-600">Ghi nhớ đăng nhập</span>
              </label>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-indigo-600 hover:text-indigo-800"
              >
                Quên mật khẩu?
              </button>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              Đăng nhập
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Chưa có tài khoản?{" "}
              <Link
                to="/register"
                className="text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                Đăng ký ngay
              </Link>
            </p>
          </div>
        </div>

        {/* Forgot Password Modal */}
        {showForgotPassword && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md relative">
              <button
                onClick={() => setShowForgotPassword(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-indigo-100 rounded-xl mb-4">
                  <Mail className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">
                  Quên mật khẩu?
                </h2>
                <p className="text-gray-600 mt-2">
                  Nhập email để nhận liên kết đặt lại
                </p>
              </div>

              <form onSubmit={onForgotPasswordSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="forgot-email"
                    type="email"
                    {...registerForgot("forgotEmail", {
                      required: "Email là bắt buộc",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Email không hợp lệ",
                      },
                    })}
                    placeholder="Nhập email"
                    autoComplete="email"
                    aria-describedby={
                      errorsForgot.forgotEmail
                        ? "forgot-email-error"
                        : undefined
                    }
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${
                      errorsForgot.forgotEmail
                        ? "border-red-300"
                        : "border-gray-300"
                    }`}
                  />
                  {errorsForgot.forgotEmail && (
                    <p
                      id="forgot-email-error"
                      className="text-red-500 text-sm mt-1"
                    >
                      {errorsForgot.forgotEmail.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-all"
                >
                  Gửi liên kết
                </button>

                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="w-full text-gray-600 hover:text-gray-800 text-sm"
                >
                  Quay lại đăng nhập
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      <style>
        {`
          input[type="password"]::-ms-reveal,
          input[type="password"]::-ms-clear,
          input[type="password"]::-webkit-credentials-auto-fill-button {
            display: none;
          }
        `}
      </style>
    </>
  );
}

import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Shield } from "lucide-react";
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-md p-10">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Login</h1>
            <p className="text-gray-500 mt-3 text-base">
              Secure access to your admin dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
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
                  placeholder="Enter your email"
                  autoComplete="email"
                  aria-label="Email address"
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 ease-in-out ${
                    errors.email ? "border-red-300" : "border-gray-200"
                  } hover:border-blue-300`}
                />
              </div>
              {errors.email && (
                <p id="email-error" className="text-red-500 text-sm mt-1.5">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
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
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-label="Password"
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 ease-in-out ${
                    errors.password ? "border-red-300" : "border-gray-200"
                  } hover:border-blue-300`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-red-500 text-sm mt-1.5">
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
                  className="h-4 w-4 text-blue-600 focus:ring-blue-400 border-gray-300 rounded"
                  aria-label="Remember me"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-blue-600 hover:text-blue-700 transition-colors duration-200"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-[1.02] focus:ring-4 focus:ring-blue-300"
              aria-label="Sign in"
            >
              Sign In
            </button>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
              >
                Register now
              </Link>
            </p>
          </div>
        </div>

        {/* Forgot Password Modal */}
        {showForgotPassword && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-lg relative">
              <button
                onClick={() => setShowForgotPassword(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                aria-label="Close modal"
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

              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Reset Password
                </h2>
                <p className="text-gray-600 mt-3 text-base">
                  Enter your email to receive a reset link
                </p>
              </div>

              <form onSubmit={onForgotPasswordSubmit} className="space-y-6">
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
                    placeholder="Enter your email"
                    autoComplete="email"
                    aria-label="Email for password reset"
                    aria-describedby={
                      errorsForgot.forgotEmail
                        ? "forgot-email-error"
                        : undefined
                    }
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 ease-in-out ${
                      errorsForgot.forgotEmail
                        ? "border-red-300"
                        : "border-gray-200"
                    } hover:border-blue-300`}
                  />
                  {errorsForgot.forgotEmail && (
                    <p
                      id="forgot-email-error"
                      className="text-red-500 text-sm mt-1.5"
                    >
                      {errorsForgot.forgotEmail.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 transform hover:scale-[1.02] focus:ring-4 focus:ring-blue-300"
                  aria-label="Send reset link"
                >
                  Send Reset Link
                </button>

                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="w-full text-gray-600 hover:text-gray-800 text-sm transition-colors duration-200"
                  aria-label="Back to login"
                >
                  Back to Login
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
      <style>
        {`
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }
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

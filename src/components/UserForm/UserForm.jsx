import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const UserForm = ({ initialData = {}, role, onSubmit }) => {
  const [formData, setFormData] = useState({
    username: initialData.username || "",
    email: initialData.email || "",
    password: initialData.password || "",
    department: initialData.department || "",
    specialty: initialData.specialty || "",
    region: initialData.region || "",
    category: initialData.category || "",
    warehouse: initialData.warehouse || "",
    campaignType: initialData.campaignType || "",
    loyaltyLevel: initialData.loyaltyLevel || "",
    supportChannel: initialData.supportChannel || "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSubmit({ ...formData, role });
    setFormData({
      username: "",
      email: "",
      password: "",
      department: "",
      specialty: "",
      region: "",
      category: "",
      warehouse: "",
      campaignType: "",
      loyaltyLevel: "",
      supportChannel: "",
    });
  };

  const renderCustomFields = () => {
    switch (role) {
      case "Kế toán":
        return (
          <input
            type="text"
            name="department"
            placeholder="Phòng ban (ví dụ: Tài chính)"
            className="border p-2 rounded"
            value={formData.department}
            onChange={handleChange}
          />
        );
      case "Pháp lý":
        return (
          <input
            type="text"
            name="specialty"
            placeholder="Chuyên môn (ví dụ: Hợp đồng)"
            className="border p-2 rounded"
            value={formData.specialty}
            onChange={handleChange}
          />
        );
      case "Quản lý người bán":
        return (
          <input
            type="text"
            name="region"
            placeholder="Khu vực quản lý (ví dụ: Miền Bắc)"
            className="border p-2 rounded"
            value={formData.region}
            onChange={handleChange}
          />
        );
      case "Quản lý sản phẩm":
        return (
          <input
            type="text"
            name="category"
            placeholder="Danh mục sản phẩm (ví dụ: Điện tử)"
            className="border p-2 rounded"
            value={formData.category}
            onChange={handleChange}
          />
        );
      case "Quản lý vận hành":
        return (
          <input
            type="text"
            name="warehouse"
            placeholder="Kho hàng (ví dụ: Kho Hà Nội)"
            className="border p-2 rounded"
            value={formData.warehouse}
            onChange={handleChange}
          />
        );
      case "Marketing":
        return (
          <input
            type="text"
            name="campaignType"
            placeholder="Loại chiến dịch (ví dụ: Quảng cáo Facebook)"
            className="border p-2 rounded"
            value={formData.campaignType}
            onChange={handleChange}
          />
        );
      case "Quản lý người mua hàng":
        return (
          <input
            type="text"
            name="loyaltyLevel"
            placeholder="Cấp độ khách hàng (ví dụ: VIP)"
            className="border p-2 rounded"
            value={formData.loyaltyLevel}
            onChange={handleChange}
          />
        );
      case "CSKH":
        return (
          <input
            type="text"
            name="supportChannel"
            placeholder="Kênh hỗ trợ (ví dụ: Chat trực tuyến)"
            className="border p-2 rounded"
            value={formData.supportChannel}
            onChange={handleChange}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="mb-6 p-4 bg-white rounded shadow">
      <h2 className="text-xl mb-2">
        {initialData.id ? "Sửa tài khoản" : "Tạo tài khoản mới"} cho {role}
      </h2>
      <div className="flex flex-col gap-4">
        <input
          type="text"
          name="username"
          placeholder="Tên tài khoản"
          className="border p-2 rounded"
          value={formData.username}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={formData.email}
          onChange={handleChange}
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Mật khẩu"
            className="border p-2 rounded w-full"
            value={formData.password}
            onChange={handleChange}
          />
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {renderCustomFields()}
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {initialData.id ? "Cập nhật" : "Tạo"}
        </button>
      </div>
    </div>
  );
};

export default UserForm;

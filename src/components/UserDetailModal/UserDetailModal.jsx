const UserDetailModal = ({ user, onClose }) => {
  if (!user) return null;

  const renderCustomDetails = () => {
    switch (user.role) {
      case "Kế toán":
        return (
          <p>
            <strong>Phòng ban:</strong> {user.department || "N/A"}
          </p>
        );
      case "Pháp lý":
        return (
          <p>
            <strong>Chuyên môn:</strong> {user.specialty || "N/A"}
          </p>
        );
      case "Quản lý người bán":
        return (
          <p>
            <strong>Khu vực quản lý:</strong> {user.region || "N/A"}
          </p>
        );
      case "Quản lý sản phẩm":
        return (
          <p>
            <strong>Danh mục sản phẩm:</strong> {user.category || "N/A"}
          </p>
        );
      case "Quản lý vận hành":
        return (
          <p>
            <strong>Kho hàng:</strong> {user.warehouse || "N/A"}
          </p>
        );
      case "Marketing":
        return (
          <p>
            <strong>Loại chiến dịch:</strong> {user.campaignType || "N/A"}
          </p>
        );
      case "Quản lý người mua hàng":
        return (
          <p>
            <strong>Cấp độ khách hàng:</strong> {user.loyaltyLevel || "N/A"}
          </p>
        );
      case "CSKH":
        return (
          <p>
            <strong>Kênh hỗ trợ:</strong> {user.supportChannel || "N/A"}
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">
          Chi tiết tài khoản cho {user.role}
        </h2>
        <p>
          <strong>Tên tài khoản:</strong> {user.username}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Mật khẩu:</strong> {user.password}
        </p>
        {renderCustomDetails()}
        <button
          onClick={onClose}
          className="mt-4 bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
        >
          Đóng
        </button>
      </div>
    </div>
  );
};

export default UserDetailModal;

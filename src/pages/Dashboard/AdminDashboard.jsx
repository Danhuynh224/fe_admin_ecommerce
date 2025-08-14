const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Tổng người dùng</h2>
          <p className="text-2xl">150</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Sản phẩm</h2>
          <p className="text-2xl">1,200</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Đơn hàng</h2>
          <p className="text-2xl">450</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

// roleEnums.js
export const Roles = {
  ADMIN: "ROLE_ADMIN",
  SUPPLIER: "ROLE_SUPPLIER",
  SUPPLIER_MANAGER: "ROLE_SUPPLIER_MANAGER",
};

export const getRoleLabel = (role) => {
  const labels = {
    [Roles.ADMIN]: "Quản trị viên",
    [Roles.SUPPLIER]: "Nhà cung cấp",
    [Roles.SUPPLIER_MANAGER]: "Quản lý nhà cung cấp",
  };
  return labels[role] || role;
};

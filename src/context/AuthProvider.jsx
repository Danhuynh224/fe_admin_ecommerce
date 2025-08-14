import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { APILogout, VerifyToken } from "../service/api.auth.service";

import useAuthRole from "../hooks/useAuthRole";
import useAuthInfo from "../hooks/useAuthInfo";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [deviceId, setDeviceId] = useState(null);
  const navigate = useNavigate();
  const authRole = useAuthRole();
  const authInfo = useAuthInfo();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedDeviceId = localStorage.getItem("deviceId");

    if (token && storedDeviceId) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          setUser({
            id: decoded.id,
            username: decoded.sub,
            roles: decoded.authorities,
          });
          setDeviceId(storedDeviceId);

          VerifyToken()
            .then((response) => {
              if (!response.data.active) {
                localStorage.clear();
                setUser(null);
                setDeviceId(null);
                navigate("/login");
              }
            })
            .catch(() => {
              localStorage.clear();
              setUser(null);
              setDeviceId(null);
              navigate("/login");
            });
        } else {
          setUser(null);
          setDeviceId(null);
          navigate("/login");
        }
      } catch {
        localStorage.clear();
        setUser(null);
        setDeviceId(null);
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const login = async (token, deviceId) => {
    localStorage.setItem("token", token);
    localStorage.setItem("deviceId", deviceId);
    const decoded = jwtDecode(token);
    setUser({
      id: decoded.id,
      username: decoded.sub,
      roles: decoded.authorities,
    });
    setDeviceId(deviceId);
    navigate("/");
  };

  const logout = async () => {
    try {
      await APILogout();
    } catch (err) {
      console.error("Lỗi khi đăng xuất:", err);
    } finally {
      localStorage.clear();
      setUser(null);
      setDeviceId(null);
      navigate("/login");
    }
  };

  const isAuthenticated = () => {
    return !!user && authRole === "ROLE_ADMIN";
  };

  return (
    <AuthContext.Provider
      value={{ user: authInfo, login, logout, isAuthenticated, deviceId }}
    >
      {children}
    </AuthContext.Provider>
  );
};

import React from "react";
import { Button } from "antd";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">
        Bảng điều khiển ({role === "admin" ? "Quản trị viên" : "Người dùng"})
      </h1>

      {role === "admin" ? (
        <div className="my-4">
          <Link to="/users">
            <Button type="primary">Quản lý Users</Button>
          </Link>
        </div>
      ) : (
        <div className="my-4">
          <Link to="/users">
            <Button type="primary">Danh sách user</Button>
          </Link>
        </div>
      )}

      <Button danger onClick={handleLogout}>
        Đăng xuất
      </Button>
    </div>
  );
}

export default Dashboard;

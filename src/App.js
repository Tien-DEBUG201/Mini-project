import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import Users from "./Components/Users";
import UserDetail from "./Components/UserDetail";

const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? children : <Navigate to="/login" />;
};

const RoleRoute = ({ children, roles }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn"); // đúng key
  const role = localStorage.getItem("role");

  if (!isLoggedIn) return <Navigate to="/login" />;
  return roles.includes(role) ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Dashboard */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/users"
        element={
          <RoleRoute roles={["admin", "user"]}>
            <Users />
          </RoleRoute>
        }
      />

      <Route
        path="/users/:id"
        element={
          <RoleRoute roles={["admin", "user"]}>
            <UserDetail />
          </RoleRoute>
        }
      />
    </Routes>
  );
}

export default App;

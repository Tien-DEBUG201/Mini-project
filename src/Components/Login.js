import React from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const onFinish = (values) => {
    if (values.username === "admin" && values.password === "123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin"); // Thêm role của admin
      message.success("Đăng nhập thành công!");
      navigate("/");
    } else if (values.username === "user" && values.password === "123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "user"); // Thêm role của user
      message.success("Đăng nhập thành công!");
      navigate("/");
    } else {
      message.error("Sai username hoặc password!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Card title="Login" className="w-96 shadow-lg">
        <Form onFinish={onFinish}>
          <Form.Item name="username" rules={[{ required: true, message: "Nhập username!" }]}>
            <Input placeholder="Username" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: "Nhập password!" }]}>
            <Input.Password placeholder="Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            Đăng nhập
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default Login;

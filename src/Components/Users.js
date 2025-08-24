import React, { useEffect, useState } from "react";
import { Table, Button, Space, Popconfirm, message, Modal, Form, Input } from "antd";
import { Link } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const role = localStorage.getItem("role");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
    message.success("Xóa user thành công (fake)");
  };

  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingUser(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      if (editingUser) {
        // Cập nhật user
        setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u)));
        message.success("Cập nhật user thành công (fake)");
      } else {
        // Thêm user mới (fake ID)
        const newUser = { id: Date.now(), ...values };
        setUsers([...users, newUser]);
        message.success("Thêm user thành công (fake)");
      }
      setIsModalOpen(false);
    });
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Website", dataIndex: "website", key: "website" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Link to={`/users/${record.id}`}>
            <Button type="link">Xem</Button>
          </Link>
          {role === "admin" && (
            <>
              <Button onClick={() => handleEdit(record)}>Sửa</Button>
              <Popconfirm
                title="Bạn có chắc muốn xoá?"
                onConfirm={() => handleDelete(record.id)}
                okText="Xóa"
                cancelText="Hủy"
              >
                <Button danger>Xóa</Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">Danh sách Users</h2>
      {role === "admin" && (
        <Button type="primary" className="mb-4" onClick={handleAdd}>
          + Thêm User
        </Button>
      )}
      <Table dataSource={users} columns={columns} rowKey="id" />

      <Modal
        title={editingUser ? "Chỉnh sửa User" : "Thêm User"}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Name" rules={[{ required: true, message: "Nhập tên!" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, message: "Nhập email!" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default Users;

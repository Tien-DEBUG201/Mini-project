import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Spin } from "antd";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <Spin className="m-6" />;

  return (
    <div className="p-6">
      <Card title={`Chi tiết User #${user.id}`} className="shadow-lg">
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Website:</b> {user.website}</p>
        <p><b>Company:</b> {user.company?.name}</p>
        <Link to="/users">← Quay lại danh sách</Link>
      </Card>
    </div>
  );
}
export default UserDetail;

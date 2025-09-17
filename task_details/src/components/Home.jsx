import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "20%" }}>
      <h1>📌 Task Manager</h1>
      <p>Welcome! Manage your tasks efficiently.</p>
      <Button type="primary" onClick={() => navigate("/tasks")}>
        Go to Task List
      </Button>
    </div>
  );
};

export default Home;

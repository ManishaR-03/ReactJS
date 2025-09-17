import React, { useState } from "react";
import { Card, Tag, Button, Space } from "antd";
import { CheckCircleOutlined, RollbackOutlined } from "@ant-design/icons";
import tasksData from "../data/tasks.json";
import { useNavigate } from "react-router-dom";

const TaskDetails = ({ selectedStatus, selectedTopic }) => {
  const today = new Date();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(tasksData);

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (selectedTopic && task.title !== selectedTopic) return false;
    if (selectedStatus === "completed") return task.completed;
    if (selectedStatus === "missing")
      return !task.completed && new Date(task.dueDate) < today;
    return true;
  });

  return (
    <div>
      {/* Back to Home button */}
      <Button
        type="link"
        icon={<RollbackOutlined />}
        onClick={() => navigate("/")}
        style={{ marginBottom: 20 }}
      >
        Back to Home
      </Button>

      {filteredTasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        filteredTasks.map((task) => (
          <Card
            key={task.id}
            title={
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </span>
            }
            extra={
              <Tag
                color={
                  task.completed ? "green" : new Date(task.dueDate) < today ? "red" : "orange"
                }
              >
                {task.completed
                  ? "Done"
                  : new Date(task.dueDate) < today
                  ? "Missing"
                  : "Assigned"}
              </Tag>
            }
            style={{ marginBottom: 16 }}
          >
            <p>{task.description}</p>
            <p>
              <b>Assigned To:</b> {task.assigned} <br />
              <b>Due Date:</b> {task.dueDate}
            </p>
            <Space>
              <Button
                type={task.completed ? "default" : "primary"}
                icon={<CheckCircleOutlined />}
                onClick={() => toggleComplete(task.id)}
              >
                {task.completed ? "Mark Incomplete" : "Mark Complete"}
              </Button>
            </Space>
          </Card>
        ))
      )}
    </div>
  );
};

export default TaskDetails;

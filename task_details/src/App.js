import { BrowserRouter, Routes, Route } from "react-router-dom";
import TaskDetails from "./components/TaskDetails";
import Home from "./components/Home";
import { Layout, Menu, theme } from "antd";
import { useState } from "react";

const { Header, Content, Footer } = Layout;

const App = () => {
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("React JS");

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const items = [
    {
      key: "all",
      label: "Assigned",
      children: [
        { key: "all_react", label: "React JS" },
        { key: "all_ui", label: "Data Science" },
        { key: "all_intro", label: "Intro to Programming" },
      ],
    },
    {
      key: "completed",
      label: "Completed",
      children: [
        { key: "completed_react", label: "React JS" },
        { key: "completed_ui", label: "Data Science" },
        { key: "completed_intro", label: "Intro to Programming" },
      ],
    },
    {
      key: "missing",
      label: "Missing",
      children: [
        { key: "missing_react", label: "React JS" },
        { key: "missing_ui", label: "Data Science" },
        { key: "missing_intro", label: "Intro to Programming" },
      ],
    },
  ];

  const onClick = (e) => {
    const [status, topicKey] = e.key.split("_");
    setSelectedStatus(status);
    const topicMap = {
      react: "React JS",
      ui: "Data Science",
      intro: "Intro to Programming",
    };
    setSelectedTopic(topicMap[topicKey]);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* Task details page */}
        <Route
          path="/tasks"
          element={
            <Layout style={{ minHeight: "100vh" }}>
              <Header>
                <Menu
                  onClick={onClick}
                  mode="horizontal"
                  selectedKeys={[
                    `${selectedStatus}_${selectedTopic.replace(/\s/g, "").toLowerCase()}`,
                  ]}
                  items={items}
                />
              </Header>
              <Content style={{ padding: "20px", background: colorBgContainer }}>
                <TaskDetails
                  selectedStatus={selectedStatus}
                  selectedTopic={selectedTopic}
                />
              </Content>
              <Footer style={{ textAlign: "center" }}>
                Task Details ©2025 
              </Footer>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

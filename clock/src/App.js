import React, { useState } from 'react';
import { Card, Button, Space, Typography, Switch } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import Clock from './components/Clock';

const { Title, Text } = Typography;

export default function App() {
  const [showClock, setShowClock] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
    
      <div className="header">
        <Title level={3} className="logo">
          <ClockCircleOutlined /> Digital Clock
        </Title>
        <Switch
          checked={darkMode}
          onChange={(checked) => setDarkMode(checked)}
          checkedChildren="🌙"
          unCheckedChildren="☀️"
        />
      </div>

      <div className="content">
        <Space direction="vertical" size="large" style={{ width: 380 }}>
          {showClock ? (
            <Card className="clock-card">
              <Clock />
              <Button block className="hide-clock-btn" onClick={() => setShowClock(false)} style={{ marginTop: 16, fontWeight: "bold" , backgroundColor: "#fff5f5", border: "1px solid gray" }}>
                Hide Clock
              </Button>
            </Card>
          ) : (
            <Card className="clock-card">
              <Text type={darkMode ? undefined : 'secondary'}>
                Clock is hidden - click below to show.
              </Text>
              <Button block onClick={() => setShowClock(true)} style={{ marginTop: 16, fontWeight: "bold" , backgroundColor: "#e7f6ff", border: "1px solid gray"}}>
                Show Clock
              </Button>
            </Card>
          )}
        </Space>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Typography, Space } from 'antd';

const { Title, Text } = Typography;

export default function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hoursMinutes = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const seconds = now.getSeconds();
  const dateString = now.toLocaleDateString();

  return (
    <Space direction="vertical" align="center" style={{ width: '100%' }}>
      <Title level={2} className="clock-time">
        {hoursMinutes}
        <Text className="clock-seconds">
          :{seconds.toString().padStart(2, '0')}
        </Text>
      </Title>
      <Text className="clock-date">{dateString}</Text>
    </Space>
  );
}

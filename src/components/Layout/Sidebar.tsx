import React from 'react';
import { Layout, Menu } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { HomeOutlined, BarChartOutlined, FileTextOutlined, SettingOutlined } from '@ant-design/icons';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <Sider 
      width={240} 
      style={{ 
        background: 'white', 
        borderRight: '1px solid #f0f0f0',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #f0f0f0' }}>
        <h2 style={{ color: '#0070f3', margin: 0, fontSize: '1.2rem', fontWeight: 600 }}>CompetiX</h2>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[currentPath]}
        style={{ 
          height: '100%', 
          borderRight: 0,
          padding: '16px 0',
        }}
        items={[
          {
            key: '/',
            icon: <HomeOutlined />,
            label: <Link to="/">首页</Link>,
            style: {
              margin: '8px 16px',
              borderRadius: 8,
              transition: 'all 0.3s ease',
            },
          },
          {
            key: '/analysis',
            icon: <BarChartOutlined />,
            label: <Link to="/analysis">分析进度</Link>,
            style: {
              margin: '8px 16px',
              borderRadius: 8,
              transition: 'all 0.3s ease',
            },
          },
          {
            key: '/report',
            icon: <FileTextOutlined />,
            label: <Link to="/report">报告</Link>,
            style: {
              margin: '8px 16px',
              borderRadius: 8,
              transition: 'all 0.3s ease',
            },
          },
          {
            key: '/settings',
            icon: <SettingOutlined />,
            label: <Link to="/settings">设置</Link>,
            style: {
              margin: '8px 16px',
              borderRadius: 8,
              transition: 'all 0.3s ease',
            },
          },
        ]}
      />
    </Sider>
  );
};

export default Sidebar;
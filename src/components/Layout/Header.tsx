import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { MenuOutlined } from '@ant-design/icons';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  isMobile?: boolean;
  toggleDrawer?: () => void;
}

const Header: React.FC<HeaderProps> = ({ isMobile, toggleDrawer }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <AntHeader 
      className="header" 
      style={{ 
        position: 'fixed', 
        top: 0, 
        zIndex: 1000, 
        width: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        background: 'white',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        height: 64,
        padding: '0 24px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {isMobile && toggleDrawer && (
          <Button 
            type="text" 
            icon={<MenuOutlined />} 
            style={{ marginRight: 16 }} 
            onClick={toggleDrawer}
          />
        )}
        <h1 style={{ color: '#0070f3', margin: 0, marginRight: 32, fontSize: '1.5rem', fontWeight: 600 }}>CompetiX</h1>
        {!isMobile && (
          <Menu 
            mode="horizontal" 
            selectedKeys={[currentPath]} 
            style={{ 
              backgroundColor: 'transparent', 
              borderBottom: 'none',
              fontSize: '14px',
            }}
            items={[
              { key: '/', label: <Link to="/">首页</Link> },
              { key: '/analysis', label: <Link to="/analysis">分析进度</Link> },
              { key: '/report', label: <Link to="/report">报告</Link> },
              { key: '/settings', label: <Link to="/settings">设置</Link> },
            ]}
          />
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Button 
          type="default" 
          style={{ 
            marginRight: 12,
            borderRadius: 8,
            borderColor: '#eaeaea',
            fontSize: '14px',
            padding: '6px 16px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          登录
        </Button>
        <Button 
          type="primary" 
          style={{ 
            borderRadius: 8,
            backgroundColor: '#0070f3',
            borderColor: '#0070f3',
            fontSize: '14px',
            padding: '6px 16px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 112, 243, 0.15)';
            e.currentTarget.style.backgroundColor = '#0056b3';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.backgroundColor = '#0070f3';
          }}
        >
          注册
        </Button>
      </div>
    </AntHeader>
  );
};

export default Header;
import React, { ReactNode, useState, useEffect } from 'react';
import { Layout, Drawer } from 'antd';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import '../../App.css';

const { Content } = Layout;

interface LayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <Layout style={{ minHeight: '100vh' }} className="transition">
      <Header isMobile={isMobile} toggleDrawer={toggleDrawer} />
      <Layout style={{ marginTop: 64 }}>
        {!isMobile && <Sidebar />}
        <Layout style={{ padding: isMobile ? '16px' : isTablet ? '20px' : '24px' }}>
          <Content
            style={{
              background: '#fff',
              padding: isMobile ? '16px' : isTablet ? '20px' : '24px',
              margin: 0,
              minHeight: 280,
              borderRadius: '12px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            }}
            className="content-wrapper"
          >
            {children}
          </Content>
          <Footer />
        </Layout>
      </Layout>
      <Drawer
        title="菜单"
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={240}
      >
        <Sidebar />
      </Drawer>
    </Layout>
  );
};

export default MainLayout;
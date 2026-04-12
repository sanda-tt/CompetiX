import React from 'react';
import { Layout } from 'antd';

const { Footer: AntFooter } = Layout;

const Footer: React.FC = () => {
  return (
    <AntFooter 
      style={{ 
        textAlign: 'center', 
        borderTop: '1px solid #f0f0f0',
        padding: '24px 0',
        marginTop: '24px',
        fontSize: '14px',
        color: '#666',
        background: 'white',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{ marginBottom: '8px' }}>CompetiX 竞品分析自动化工具 ©2026</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '16px' }}>
          <a href="#" style={{ color: '#666', textDecoration: 'none' }}>关于我们</a>
          <a href="#" style={{ color: '#666', textDecoration: 'none' }}>使用文档</a>
          <a href="#" style={{ color: '#666', textDecoration: 'none' }}>联系我们</a>
          <a href="#" style={{ color: '#666', textDecoration: 'none' }}>隐私政策</a>
        </div>
        <p style={{ fontSize: '12px', color: '#999' }}>Created by Team</p>
      </div>
    </AntFooter>
  );
};

export default Footer;
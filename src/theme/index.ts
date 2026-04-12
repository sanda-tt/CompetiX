

// 自定义主题配置
export const themeConfig = {
  token: {
    colorPrimary: '#0070f3',
    colorLink: '#0070f3',
    colorLinkHover: '#0056b3',
    borderRadius: 8,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    boxShadowHover: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
  components: {
    Button: {
      borderRadius: 8,
    },
    Menu: {
      borderRadius: 8,
      itemHoverBg: '#f0f7ff',
      itemSelectedBg: '#e6f0ff',
    },
    Layout: {
      headerBg: '#ffffff',
      siderBg: '#ffffff',
      contentBg: '#f5f5f5',
    },
  },
};

export default themeConfig;
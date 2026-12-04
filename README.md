# CompetiX - 竞品分析自动化工具

## 项目简介

CompetiX 是一款 AI 驱动的竞品分析自动化工具，用户只需输入产品名称或 URL，系统即可自动识别竞品、采集多维度数据、生成专业级别的竞品对比分析报告，并支持导出为 PDF 或分享链接。

**核心价值**：将传统竞品分析的时间从 3-7 天压缩至几分钟内完成，降低竞品分析门槛，提升分析质量与效率。

## 功能特性

### 🔍 智能分析
- 自动识别竞品并进行多维度分析
- 支持输入产品名称或 URL
- 支持选择行业领域和分析模板
- 支持 AI 自动推荐竞品

### 📊 报告展示
- 执行摘要（Executive Summary）
- 竞品概览卡片
- 多维度对比分析：
  - 产品定位对比
  - 功能对比矩阵
  - 用户体验对比
  - 定价策略对比
  - 市场表现与口碑
  - SWOT 分析
- 综合评分与结论

### 🎨 图表可视化
- 功能覆盖率雷达图
- 用户体验评分雷达图
- 价格对比柱状图
- 市场地位气泡图
- SWOT 四象限图
- 综合评分雷达图

### ✏️ 编辑与重新生成
- 支持编辑 AI 生成的文本内容
- 支持对报告中的各个模块进行单独重新生成
- 支持添加/删除竞品后重新生成报告
- 支持调整分析维度的权重

### 📤 导出与分享
- 一键导出为 PDF 文档
- 生成可分享的在线链接
- 支持复制报告链接到剪贴板

### 🔧 设置管理
- API Key 配置与管理
- 支持多个 AI 服务商选择（OpenAI、Claude、Gemini）
- API Key 仅存储在本地浏览器中
- 安全提示和使用说明

## 技术栈

- **前端框架**：React + TypeScript + Vite
- **UI 组件库**：Ant Design 5.x
- **图表库**：ECharts
- **状态管理**：Zustand
- **路由**：React Router v6
- **PDF 导出**：html2canvas + jsPDF
- **部署**：支持 Vercel / Netlify 静态部署

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/sanda-tt/CompetiX
cd CompetiX
```

### 2. 安装依赖

```bash
npm ci
```

仓库已提交 `package-lock.json`；`npm ci` 按锁文件安装，保持本地与其他开发环境的依赖版本一致。

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 构建生产版本

```bash
npm run build
```

要在本地检查构建产物，构建成功后运行：

```bash
npm run preview
```

`preview` 用于本地预览，不是生产部署命令。

## 使用指南

1. **设置 API Key**：在设置页面配置您的 AI API Key
2. **输入产品信息**：在首页输入核心产品名称，选择行业领域和分析模板
3. **开始分析**：点击「开始分析」按钮，系统会自动进行竞品分析
4. **查看报告**：分析完成后，系统会自动跳转到报告页面
5. **编辑与调整**：您可以对报告进行编辑、调整分析维度、重新生成某个模块的内容
6. **导出与分享**：支持导出为 PDF 或生成分享链接

## 项目结构

```
CompetiX/
├── public/             # 静态资源
├── src/
│   ├── components/     # 组件
│   │   ├── Layout/     # 布局组件
│   │   └── ...
│   ├── pages/          # 页面
│   │   ├── Home.tsx    # 首页/输入页
│   │   ├── Analysis.tsx # 分析进度页
│   │   ├── Report.tsx  # 报告展示页
│   │   └── Settings.tsx # 设置页
│   ├── services/       # 服务
│   │   └── ai-api/     # AI API 封装
│   ├── store/          # 状态管理
│   ├── router/         # 路由配置
│   ├── theme/          # 主题配置
│   ├── App.tsx         # 应用根组件
│   └── main.tsx        # 应用入口
├── .gitignore
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 注意事项

- **API Key 安全**：API Key 仅存储在本地浏览器的 localStorage 中，不上传服务器
- **网络连接**：使用过程中需要保持网络连接，以便调用 AI API
- **浏览器兼容性**：建议使用 Chrome、Firefox、Safari、Edge 等现代浏览器
- **性能优化**：大型报告的生成和导出可能需要一些时间，请耐心等待

## 未来规划

- [ ] 支持更多行业的分析模板
- [ ] 增加更多图表类型和可视化效果
- [ ] 支持团队协作和报告版本控制
- [ ] 增加实时数据采集和监控功能
- [ ] 支持更多 AI 服务商

## 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目！

## 许可证

MIT License

## 联系

- 项目地址：[https://github.com/sanda-tt/CompetiX](https://github.com/sanda-tt/CompetiX)

---

**输入一个产品名称，几分钟内获得一份专业竞品分析报告** 🚀
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Input, Select, Space, List, Typography, Tag, message } from 'antd';

const { Option } = Select;
const { Text, Paragraph } = Typography;

interface Competitor {
  id: string;
  name: string;
}

interface HistoryItem {
  id: string;
  productName: string;
  competitors: string[];
  industry: string;
  template: string;
  timestamp: number;
}

const Home: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [competitors, setCompetitors] = useState<Competitor[]>([{ id: '1', name: '' }]);
  const [industry, setIndustry] = useState('');
  const [template, setTemplate] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // 行业领域选项
  const industryOptions = [
    '电子商务', '社交媒体', '移动应用', '金融科技', '教育科技',
    '医疗健康', '人工智能', '云计算', '游戏', '其他'
  ];

  // 分析模板选项
  const templateOptions = [
    '功能对比分析', '性能测试分析', '用户体验分析', '市场定位分析', '综合分析'
  ];

  // 从localStorage加载历史记录
  useEffect(() => {
    const savedHistory = localStorage.getItem('competitorAnalysisHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // 保存历史记录到localStorage
  const saveHistory = (item: HistoryItem) => {
    const newHistory = [item, ...history.filter(h => h.id !== item.id)];
    setHistory(newHistory);
    localStorage.setItem('competitorAnalysisHistory', JSON.stringify(newHistory));
  };

  // 删除历史记录
  const deleteHistory = (id: string) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem('competitorAnalysisHistory', JSON.stringify(newHistory));
  };

  // 添加竞品输入框
  const addCompetitor = () => {
    const newId = (competitors.length + 1).toString();
    setCompetitors([...competitors, { id: newId, name: '' }]);
  };

  // 删除竞品输入框
  const removeCompetitor = (id: string) => {
    if (competitors.length > 1) {
      setCompetitors(competitors.filter(comp => comp.id !== id));
    }
  };

  // 更新竞品名称
  const updateCompetitorName = (id: string, name: string) => {
    setCompetitors(competitors.map(comp => 
      comp.id === id ? { ...comp, name } : comp
    ));
  };

  // AI自动推荐竞品
  const recommendCompetitors = () => {
    // 模拟AI推荐功能
    message.info('AI正在分析并推荐竞品...');
    setTimeout(() => {
      const recommendedCompetitors = [
        { id: '1', name: '竞品A' },
        { id: '2', name: '竞品B' },
        { id: '3', name: '竞品C' }
      ];
      setCompetitors(recommendedCompetitors);
      message.success('竞品推荐完成');
    }, 1500);
  };

  // 开始分析
  const startAnalysis = () => {
    if (!productName) {
      message.error('请输入核心产品名称');
      return;
    }

    const validCompetitors = competitors.filter(comp => comp.name.trim() !== '');
    if (validCompetitors.length === 0) {
      message.error('请至少输入一个竞品名称');
      return;
    }

    if (!industry) {
      message.error('请选择行业领域');
      return;
    }

    if (!template) {
      message.error('请选择分析模板');
      return;
    }

    // 创建历史记录
    const historyItem: HistoryItem = {
      id: Date.now().toString(),
      productName,
      competitors: validCompetitors.map(comp => comp.name),
      industry,
      template,
      timestamp: Date.now()
    };

    saveHistory(historyItem);
    message.success('分析项目已创建');

    // 重置表单
    setProductName('');
    setProductUrl('');
    setCompetitors([{ id: '1', name: '' }]);
    setIndustry('');
    setTemplate('');
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div>
      <h1>首页</h1>
      <Row gutter={[16, 16]}>
        <Col span={16}>
          <Card title="竞品分析输入" bordered={false}>
            <Space direction="vertical" style={{ width: '100%' }}>
              {/* 核心产品输入 */}
              <div>
                <Text strong>核心产品名称:</Text>
                <Input 
                  value={productName} 
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="请输入核心产品名称"
                  style={{ width: '100%', marginTop: 8 }}
                />
              </div>
              <div>
                <Text strong>核心产品URL:</Text>
                <Input 
                  value={productUrl} 
                  onChange={(e) => setProductUrl(e.target.value)}
                  placeholder="请输入核心产品URL（可选）"
                  style={{ width: '100%', marginTop: 8 }}
                />
              </div>

              {/* 竞品输入区域 */}
              <div>
                <Space style={{ width: '100%', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text strong>竞品名称:</Text>
                  <Button type="dashed" onClick={addCompetitor}>
                    添加竞品
                  </Button>
                </Space>
                {competitors.map((competitor) => (
                  <Space key={competitor.id} style={{ width: '100%', marginTop: 8 }}>
                    <Input 
                      value={competitor.name} 
                      onChange={(e) => updateCompetitorName(competitor.id, e.target.value)}
                      placeholder={`请输入竞品${competitor.id}名称`}
                      style={{ flex: 1 }}
                    />
                    <Button 
                      danger 
                      onClick={() => removeCompetitor(competitor.id)}
                      disabled={competitors.length === 1}
                    >
                      删除
                    </Button>
                  </Space>
                ))}
                <Button 
                  type="default" 
                  style={{ marginTop: 12 }} 
                  onClick={recommendCompetitors}
                >
                  AI 自动推荐竞品
                </Button>
              </div>

              {/* 行业领域选择 */}
              <div>
                <Text strong>行业领域:</Text>
                <Select
                  value={industry}
                  onChange={setIndustry}
                  placeholder="请选择行业领域"
                  style={{ width: '100%', marginTop: 8 }}
                >
                  {industryOptions.map((option) => (
                    <Option key={option} value={option}>{option}</Option>
                  ))}
                </Select>
              </div>

              {/* 分析模板选择 */}
              <div>
                <Text strong>分析模板:</Text>
                <Select
                  value={template}
                  onChange={setTemplate}
                  placeholder="请选择分析模板"
                  style={{ width: '100%', marginTop: 8 }}
                >
                  {templateOptions.map((option) => (
                    <Option key={option} value={option}>{option}</Option>
                  ))}
                </Select>
              </div>

              {/* 开始分析按钮 */}
              <Button 
                type="primary" 
                size="large" 
                onClick={startAnalysis}
                style={{ marginTop: 16 }}
              >
                开始分析
              </Button>
            </Space>
          </Card>
        </Col>

        {/* 历史记录展示 */}
        <Col span={8}>
          <Card title="历史记录" bordered={false}>
            <List
              itemLayout="vertical"
              dataSource={history}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button 
                      key="delete" 
                      danger 
                      size="small" 
                      onClick={() => deleteHistory(item.id)}
                    >
                      删除
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Space>
                        <Text strong>{item.productName}</Text>
                        <Tag color="blue">{item.industry}</Tag>
                        <Tag color="green">{item.template}</Tag>
                      </Space>
                    }
                    description={
                      <Paragraph>
                        竞品: {item.competitors.join(', ')}
                        <br />
                        <Text type="secondary">{formatTime(item.timestamp)}</Text>
                      </Paragraph>
                    }
                  />
                </List.Item>
              )}
              locale={{ emptyText: '暂无历史记录' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
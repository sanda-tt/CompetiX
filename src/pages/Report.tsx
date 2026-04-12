import React, { useEffect, useRef, useState } from 'react';
import { Card, Row, Col, Button, Typography, Descriptions, Table, Tag, Space, Progress, Divider, Input, Slider, Modal, message, notification } from 'antd';
import { DownloadOutlined, ShareAltOutlined, EditOutlined, PlusOutlined, ReloadOutlined, DeleteOutlined, CopyOutlined } from '@ant-design/icons';
import * as echarts from 'echarts';
import { useStore } from '../store';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


const { Title, Paragraph, Text } = Typography;

const Report: React.FC = () => {
  // 图表容器引用
  const featureRadarRef = useRef<HTMLDivElement>(null);
  const userExpRadarRef = useRef<HTMLDivElement>(null);
  const priceBarRef = useRef<HTMLDivElement>(null);
  const marketBubbleRef = useRef<HTMLDivElement>(null);
  const swotQuadrantRef = useRef<HTMLDivElement>(null);
  const overallRadarRef = useRef<HTMLDivElement>(null);

  // 从store获取状态
  const {
    reportData,
    dimensionWeights,
    editingSection,
    isLoading,
    updateReportData,
    addCompetitor,
    removeCompetitor,
    updateDimensionWeight,
    regenerateModule,
    startEditing,
    endEditing
  } = useStore();

  // 编辑状态
  const [editValue, setEditValue] = useState('');
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [shareLink, setShareLink] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);

  // 处理编辑开始
  const handleStartEdit = (section: string, value: string) => {
    setEditValue(value);
    startEditing(section);
  };

  // 处理编辑保存
  const handleSaveEdit = (section: string) => {
    switch (section) {
      case 'summary':
        updateReportData({ summary: editValue });
        break;
      case 'conclusion':
        updateReportData({ conclusion: editValue });
        break;
      default:
        break;
    }
    endEditing();
  };

  // 处理重新生成模块
  const handleRegenerateModule = async (module: string) => {
    try {
      await regenerateModule(module);
      message.success(`模块 ${module} 重新生成成功`);
    } catch (error) {
      message.error('重新生成失败，请重试');
    }
  };

  // 处理竞品删除
  const handleRemoveCompetitor = (id: string) => {
    removeCompetitor(id);
  };

  // 处理PDF导出
  const handleExportPDF = async () => {
    try {
      message.loading('正在生成PDF...');
      
      // 获取整个报告内容
      const reportElement = document.querySelector('div[style*="padding: 24px"]') as HTMLElement;
      if (!reportElement) {
        message.error('未找到报告内容');
        return;
      }

      // 使用html2canvas将页面转换为图片
      const canvas = await html2canvas(reportElement, {
        scale: 2, // 提高清晰度
        useCORS: true, // 允许跨域图片
        logging: false,
        scrollX: 0,
        scrollY: 0
      });

      // 将canvas转换为PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 10;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${reportData.title}_竞品分析报告.pdf`);
      
      message.success('PDF导出成功');
    } catch (error) {
      console.error('PDF导出失败:', error);
      message.error('PDF导出失败，请重试');
    }
  };

  // 处理分享链接生成
  const handleGenerateShareLink = () => {
    // 生成分享链接，将报告数据编码到URL参数中
    const shareData = {
      title: reportData.title,
      competitors: reportData.competitors.map(comp => comp.name)
    };
    
    const encodedData = btoa(JSON.stringify(shareData));
    const url = `${window.location.origin}${window.location.pathname}?share=${encodedData}`;
    
    setShareLink(url);
    setShowShareModal(true);
  };

  // 处理链接复制到剪贴板
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      notification.success({
        message: '复制成功',
        description: '分享链接已复制到剪贴板',
        placement: 'topRight'
      });
    } catch (error) {
      console.error('复制失败:', error);
      notification.error({
        message: '复制失败',
        description: '请手动复制链接',
        placement: 'topRight'
      });
    }
  };

  // 初始化图表
  const initCharts = () => {
    // 功能覆盖率雷达图
    if (featureRadarRef.current) {
      const featureChart = echarts.init(featureRadarRef.current);
      const competitorNames = reportData.competitors.map(comp => comp.name);
      const featureOption = {
        title: {
          text: '功能覆盖率',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          data: competitorNames,
          bottom: 0
        },
        radar: {
          indicator: reportData.comparisonData.featureComparison.map(item => ({
            name: item.feature,
            max: 100
          }))
        },
        series: [
          {
            name: '功能覆盖率',
            type: 'radar',
            data: competitorNames.map((name, index) => ({
              value: reportData.comparisonData.featureComparison.map(item => item[name as any]),
              name,
              areaStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.2)`
              },
              lineStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              },
              itemStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              }
            }))
          }
        ]
      };
      featureChart.setOption(featureOption);
      window.addEventListener('resize', () => featureChart.resize());
    }

    // 用户体验评分雷达图
    if (userExpRadarRef.current) {
      const userExpChart = echarts.init(userExpRadarRef.current);
      const competitorNames = reportData.competitors.map(comp => comp.name);
      const userExpOption = {
        title: {
          text: '用户体验评分',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          data: competitorNames,
          bottom: 0
        },
        radar: {
          indicator: reportData.comparisonData.userExperience.map(item => ({
            name: item.aspect,
            max: 100
          }))
        },
        series: [
          {
            name: '用户体验评分',
            type: 'radar',
            data: competitorNames.map((name, index) => ({
              value: reportData.comparisonData.userExperience.map(item => item[name as any]),
              name,
              areaStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.2)`
              },
              lineStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              },
              itemStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              }
            }))
          }
        ]
      };
      userExpChart.setOption(userExpOption);
      window.addEventListener('resize', () => userExpChart.resize());
    }

    // 价格对比柱状图
    if (priceBarRef.current) {
      const priceChart = echarts.init(priceBarRef.current);
      const competitorNames = reportData.competitors.map(comp => comp.name);
      // 将价格策略转换为数值
      const priceData = reportData.comparisonData.pricingStrategy.map(item => {
        const data: any = { strategy: item.strategy };
        competitorNames.forEach(name => {
          const value = item[name as any];
          data[name] = value === '非常高' ? 95 : value === '高' ? 90 : value === '中高' ? 75 : value === '中' ? 60 : 40;
        });
        return data;
      });
      const priceOption = {
        title: {
          text: '价格策略对比',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        legend: {
          data: competitorNames,
          bottom: 0
        },
        xAxis: {
          type: 'category',
          data: priceData.map(item => item.strategy)
        },
        yAxis: {
          type: 'value',
          max: 100
        },
        series: competitorNames.map((name, index) => ({
          name,
          type: 'bar',
          data: priceData.map(item => item[name]),
          itemStyle: {
            color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.8)`
          }
        }))
      };
      priceChart.setOption(priceOption);
      window.addEventListener('resize', () => priceChart.resize());
    }

    // 市场地位气泡图
    if (marketBubbleRef.current) {
      const marketChart = echarts.init(marketBubbleRef.current);
      const competitorNames = reportData.competitors.map(comp => comp.name);
      const marketOption = {
        title: {
          text: '市场地位分析',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: function(params: any) {
            return `${params.name}<br/>市场份额: ${params.value[0]}%<br/>用户增长率: ${params.value[1]}%<br/>客单价: ¥${params.value[2]}`;
          }
        },
        xAxis: {
          type: 'value',
          name: '市场份额 (%)',
          min: 0,
          max: 40
        },
        yAxis: {
          type: 'value',
          name: '用户增长率 (%)',
          min: 0,
          max: 40
        },
        series: [
          {
            type: 'scatter',
            data: competitorNames.map((name, index) => ({
              value: [
                reportData.comparisonData.marketPerformance[0][name as any],
                reportData.comparisonData.marketPerformance[1][name as any],
                reportData.comparisonData.marketPerformance[2][name as any]
              ],
              name,
              itemStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.8)`
              },
              symbolSize: Number(reportData.comparisonData.marketPerformance[3][name as any]) / 2
            }))
          }
        ]
      };
      marketChart.setOption(marketOption);
      window.addEventListener('resize', () => marketChart.resize());
    }

    // SWOT四象限图
    if (swotQuadrantRef.current) {
      const swotChart = echarts.init(swotQuadrantRef.current);
      // 为每个平台的SWOT因素分配分数
      const swotData = Object.entries(reportData.comparisonData.swotAnalysis).map(([platform, analysis], index) => {
        // 简单计算各维度的分数
        const strengthsScore = analysis.strengths.length * 25;
        const weaknessesScore = analysis.weaknesses.length * 25;
        const opportunitiesScore = analysis.opportunities.length * 25;
        const threatsScore = analysis.threats.length * 25;
        return {
          name: platform,
          value: [strengthsScore - weaknessesScore, opportunitiesScore - threatsScore],
          itemStyle: {
            color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.8)`
          },
          symbolSize: 40
        };
      });
      const swotOption = {
        title: {
          text: 'SWOT四象限分析',
          left: 'center'
        },
        tooltip: {
          trigger: 'item',
          formatter: function(params: any) {
            return params.name;
          }
        },
        xAxis: {
          type: 'value',
          name: '内部因素 (优势-劣势)',
          min: -100,
          max: 100,
          axisLine: {
            lineStyle: {
              color: '#000'
            }
          },
          splitLine: {
            lineStyle: {
              type: 'dashed',
              color: '#ccc'
            }
          }
        },
        yAxis: {
          type: 'value',
          name: '外部因素 (机会-威胁)',
          min: -100,
          max: 100,
          axisLine: {
            lineStyle: {
              color: '#000'
            }
          },
          splitLine: {
            lineStyle: {
              type: 'dashed',
              color: '#ccc'
            }
          }
        },
        series: [
          {
            type: 'scatter',
            data: swotData
          }
        ]
      };
      swotChart.setOption(swotOption);
      window.addEventListener('resize', () => swotChart.resize());
    }

    // 综合评分雷达图
    if (overallRadarRef.current) {
      const overallChart = echarts.init(overallRadarRef.current);
      const competitorNames = reportData.competitors.map(comp => comp.name);
      const overallOption = {
        title: {
          text: '综合评分',
          left: 'center'
        },
        tooltip: {
          trigger: 'item'
        },
        legend: {
          data: competitorNames,
          bottom: 0
        },
        radar: {
          indicator: reportData.overallScores.slice(0, 5).map(item => ({
            name: item.category,
            max: 100
          }))
        },
        series: [
          {
            name: '综合评分',
            type: 'radar',
            data: competitorNames.map((name, index) => ({
              value: reportData.overallScores.slice(0, 5).map(item => item[name as any]),
              name,
              areaStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 0.2)`
              },
              lineStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              },
              itemStyle: {
                color: `rgba(${54 + index * 20}, ${162 - index * 40}, ${235 - index * 80}, 1)`
              }
            }))
          }
        ]
      };
      overallChart.setOption(overallOption);
      window.addEventListener('resize', () => overallChart.resize());
    }
  };

  // 组件挂载后初始化图表
  useEffect(() => {
    initCharts();
  }, [reportData]);


  return (
    <div style={{ padding: '24px' }}>
      {/* 报告头部 */}
      <Card bordered={false} style={{ marginBottom: 24 }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={2}>{reportData.title}</Title>
            <Text type="secondary">生成日期: {reportData.date}</Text>
          </Col>
          <Col>
            <Space>
              <Button type="primary" icon={<DownloadOutlined />} onClick={handleExportPDF}>导出PDF</Button>
              <Button icon={<ShareAltOutlined />} onClick={handleGenerateShareLink}>分享链接</Button>
              <Button icon={<EditOutlined />}>返回编辑</Button>
              <Button icon={<PlusOutlined />}>新建分析</Button>
              <Button onClick={() => setShowWeightModal(true)}>调整维度权重</Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 执行摘要模块 */}
      <Card 
        title={
          <Space>
            "执行摘要"
            <Button 
              size="small" 
              icon={<EditOutlined />} 
              onClick={() => handleStartEdit('summary', reportData.summary)}
            >
              编辑
            </Button>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('summary')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
        } 
        bordered={false} 
        style={{ marginBottom: 24 }}
      >
        {editingSection === 'summary' ? (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Input.TextArea 
              value={editValue} 
              onChange={(e) => setEditValue(e.target.value)} 
              rows={4}
              style={{ width: '100%' }}
            />
            <Space>
              <Button onClick={() => handleSaveEdit('summary')}>保存</Button>
              <Button onClick={endEditing}>取消</Button>
            </Space>
          </Space>
        ) : (
          <Paragraph>{reportData.summary}</Paragraph>
        )}
      </Card>

      {/* 竞品概览卡片 */}
      <Card 
        title={
          <Space>
            "竞品概览"
            <Button 
              size="small" 
              icon={<PlusOutlined />} 
              onClick={addCompetitor}
            >
              添加竞品
            </Button>
          </Space>
        } 
        bordered={false} 
        style={{ marginBottom: 24 }}
      >
        <Row gutter={[16, 16]}>
          {reportData.competitors.map((competitor) => (
            <Col span={8} key={competitor.id}>
              <Card 
                size="small" 
                title={
                  <Space>
                    {competitor.name}
                    <Button 
                      size="small" 
                      danger 
                      icon={<DeleteOutlined />}
                      onClick={() => handleRemoveCompetitor(competitor.id)}
                    >
                      删除
                    </Button>
                  </Space>
                } 
                bordered={false}
              >
                <Descriptions size="small" column={1}>
                  <Descriptions.Item label="平台描述">{competitor.description}</Descriptions.Item>
                  <Descriptions.Item label="市场份额">
                    <div>
                      <Progress percent={competitor.marketShare} size="small" />
                      <Text style={{ marginTop: 4, display: 'block' }}>{competitor.marketShare}%</Text>
                    </div>
                  </Descriptions.Item>
                  <Descriptions.Item label="用户基数">{competitor.userBase}</Descriptions.Item>
                  <Descriptions.Item label="优势">
                    {competitor.strengths.map((strength, i) => (
                      <Tag key={i} color="green" style={{ marginBottom: 4 }}>{strength}</Tag>
                    ))}
                  </Descriptions.Item>
                  <Descriptions.Item label="劣势">
                    {competitor.weaknesses.map((weakness, i) => (
                      <Tag key={i} color="red" style={{ marginBottom: 4 }}>{weakness}</Tag>
                    ))}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      {/* 多维度对比分析模块 */}
      <Card title="多维度对比分析" bordered={false} style={{ marginBottom: 24 }}>
        {/* 产品定位 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>产品定位</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('productPositioning')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Table 
            dataSource={reportData.comparisonData.productPositioning} 
            columns={[
              { title: '维度', dataIndex: 'dimension', key: 'dimension' },
              ...reportData.competitors.map(comp => ({
                title: comp.name, 
                dataIndex: comp.name, 
                key: comp.name
              }))
            ]} 
            size="small" 
          />
        </div>

        {/* 功能对比 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>功能对比</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('featureComparison')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Table 
                dataSource={reportData.comparisonData.featureComparison} 
                columns={[
                  { title: '功能', dataIndex: 'feature', key: 'feature' },
                  ...reportData.competitors.map(comp => ({
                    title: comp.name, 
                    dataIndex: comp.name, 
                    key: comp.name,
                    render: (text: any) => <Progress percent={text} size="small" />
                  }))
                ]} 
                size="small" 
              />
            </Col>
            <Col span={12}>
              <div ref={featureRadarRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>

        {/* 用户体验 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>用户体验</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('userExperience')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Table 
                dataSource={reportData.comparisonData.userExperience} 
                columns={[
                  { title: '方面', dataIndex: 'aspect', key: 'aspect' },
                  ...reportData.competitors.map(comp => ({
                    title: comp.name, 
                    dataIndex: comp.name, 
                    key: comp.name,
                    render: (text: any) => <Progress percent={text} size="small" />
                  }))
                ]} 
                size="small" 
              />
            </Col>
            <Col span={12}>
              <div ref={userExpRadarRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>

        {/* 定价策略 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>定价策略</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('pricingStrategy')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Table 
                dataSource={reportData.comparisonData.pricingStrategy} 
                columns={[
                  { title: '策略', dataIndex: 'strategy', key: 'strategy' },
                  ...reportData.competitors.map(comp => ({
                    title: comp.name, 
                    dataIndex: comp.name, 
                    key: comp.name
                  }))
                ]} 
                size="small" 
              />
            </Col>
            <Col span={12}>
              <div ref={priceBarRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>

        {/* 市场表现 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>市场表现</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('marketPerformance')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Table 
                dataSource={reportData.comparisonData.marketPerformance} 
                columns={[
                  { title: '指标', dataIndex: 'metric', key: 'metric' },
                  ...reportData.competitors.map(comp => ({
                    title: comp.name, 
                    dataIndex: comp.name, 
                    key: comp.name
                  }))
                ]} 
                size="small" 
              />
            </Col>
            <Col span={12}>
              <div ref={marketBubbleRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>

        {/* SWOT分析 */}
        <div style={{ marginBottom: 24 }}>
          <Space style={{ marginBottom: 16 }}>
            <Title level={4}>SWOT分析</Title>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('swotAnalysis')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Row gutter={[16, 16]}>
                {Object.entries(reportData.comparisonData.swotAnalysis).map(([platform, analysis]) => (
                  <Col span={8} key={platform}>
                    <Card size="small" title={platform} bordered={false}>
                      <div style={{ marginBottom: 12 }}>
                        <Text strong style={{ color: '#52c41a' }}>优势：</Text>
                        <ul style={{ margin: '8px 0 0 16px' }}>
                          {analysis.strengths.map((item, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div style={{ marginBottom: 12 }}>
                        <Text strong style={{ color: '#ff4d4f' }}>劣势：</Text>
                        <ul style={{ margin: '8px 0 0 16px' }}>
                          {analysis.weaknesses.map((item, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div style={{ marginBottom: 12 }}>
                        <Text strong style={{ color: '#1890ff' }}>机会：</Text>
                        <ul style={{ margin: '8px 0 0 16px' }}>
                          {analysis.opportunities.map((item, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <Text strong style={{ color: '#faad14' }}>威胁：</Text>
                        <ul style={{ margin: '8px 0 0 16px' }}>
                          {analysis.threats.map((item, i) => (
                            <li key={i} style={{ marginBottom: 4 }}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
            <Col span={12}>
              <div ref={swotQuadrantRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>
      </Card>

      {/* 综合评分与结论模块 */}
      <Card 
        title={
          <Space>
            "综合评分与结论"
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('overallScores')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
        } 
        bordered={false}
      >
        <div style={{ marginBottom: 24 }}>
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <Table 
                dataSource={reportData.overallScores} 
                columns={[
                  { title: '评估维度', dataIndex: 'category', key: 'category' },
                  ...reportData.competitors.map(comp => ({
                    title: comp.name, 
                    dataIndex: comp.name, 
                    key: comp.name,
                    render: (text: any) => (
                      <div>
                        <Progress percent={text} size="small" />
                        <Text style={{ marginTop: 4, display: 'block', textAlign: 'center' }}>{text}</Text>
                      </div>
                    )
                  }))
                ]} 
                size="small" 
              />
            </Col>
            <Col span={12}>
              <div ref={overallRadarRef} style={{ width: '100%', height: '400px' }} />
            </Col>
          </Row>
        </div>

        <Divider orientation="left">
          <Space>
            "结论"
            <Button 
              size="small" 
              icon={<EditOutlined />} 
              onClick={() => handleStartEdit('conclusion', reportData.conclusion)}
            >
              编辑
            </Button>
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={() => handleRegenerateModule('conclusion')}
              loading={isLoading}
            >
              重新生成
            </Button>
          </Space>
        </Divider>
        {editingSection === 'conclusion' ? (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Input.TextArea 
              value={editValue} 
              onChange={(e) => setEditValue(e.target.value)} 
              rows={4}
              style={{ width: '100%' }}
            />
            <Space>
              <Button onClick={() => handleSaveEdit('conclusion')}>保存</Button>
              <Button onClick={endEditing}>取消</Button>
            </Space>
          </Space>
        ) : (
          <Paragraph>{reportData.conclusion}</Paragraph>
        )}
      </Card>

      {/* 维度权重调整模态框 */}
      <Modal
        title="调整分析维度权重"
        open={showWeightModal}
        onCancel={() => setShowWeightModal(false)}
        onOk={() => setShowWeightModal(false)}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          {dimensionWeights.map((item) => (
            <div key={item.category} style={{ width: '100%' }}>
              <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 8 }}>
                <Text>{item.category}</Text>
                <Text>{item.weight}%</Text>
              </Space>
              <Slider
                min={0}
                max={100}
                value={item.weight}
                onChange={(value) => updateDimensionWeight(item.category, value)}
              />
            </div>
          ))}
          <Text type="secondary">
            总权重: {dimensionWeights.reduce((sum, item) => sum + item.weight, 0)}%
          </Text>
        </Space>
      </Modal>

      {/* 分享链接模态框 */}
      <Modal
        title="分享报告链接"
        open={showShareModal}
        onCancel={() => setShowShareModal(false)}
        onOk={() => setShowShareModal(false)}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <Text>复制以下链接分享给他人：</Text>
          <Input
            value={shareLink}
            readOnly
            style={{ margin: '16px 0' }}
          />
          <Button
            type="primary"
            icon={<CopyOutlined />}
            onClick={handleCopyLink}
          >
            复制链接
          </Button>
          <Text type="secondary">
            通过此链接，他人可以查看当前报告的摘要信息
          </Text>
        </Space>
      </Modal>
    </div>
  );
};

export default Report;
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Progress, Steps, Spin, Typography, Skeleton } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Step } = Steps;
const { Paragraph } = Typography;

const Analysis: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [aiThinking, setAiThinking] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const navigate = useNavigate();

  const steps = [
    { title: '识别竞品', description: '正在分析和识别相关竞品...' },
    { title: '采集数据', description: '正在从多个来源采集数据...' },
    { title: '多维分析', description: '正在进行深度分析和对比...' },
    { title: '生成报告', description: '正在生成详细的分析报告...' }
  ];

  const aiThoughts = [
    '正在分析用户输入的需求...',
    '识别到多个潜在竞品...',
    '开始采集竞品数据...',
    '分析竞品的核心功能和特点...',
    '进行市场定位对比...',
    '分析用户体验和界面设计...',
    '评估技术架构和性能...',
    '生成详细的分析报告...',
    '分析完成，准备跳转到报告页面...'
  ];

  useEffect(() => {
    // 模拟加载过程
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
      startAnalysis();
    }, 1500);

    return () => clearTimeout(loadingTimer);
  }, []);

  const startAnalysis = () => {
    setIsStreaming(true);
    let stepProgress = 0;
    let thoughtIndex = 0;
    let currentThought = '';

    // 模拟分析过程
    const analysisInterval = setInterval(() => {
      stepProgress += 1;
      setProgress(stepProgress);

      // 更新当前步骤
      const newStep = Math.floor(stepProgress / 25);
      if (newStep !== currentStep) {
        setCurrentStep(newStep);
      }

      // 模拟AI思考过程的streaming效果
      if (thoughtIndex < aiThoughts.length) {
        if (currentThought.length < aiThoughts[thoughtIndex].length) {
          currentThought = aiThoughts[thoughtIndex].substring(0, currentThought.length + 1);
          setAiThinking(currentThought);
        } else {
          setTimeout(() => {
            thoughtIndex++;
            currentThought = '';
            if (thoughtIndex < aiThoughts.length) {
              setAiThinking('');
            }
          }, 800);
        }
      }

      // 分析完成
      if (stepProgress >= 100) {
        clearInterval(analysisInterval);
        setIsStreaming(false);
        // 跳转到报告页面
        setTimeout(() => {
          navigate('/report');
        }, 1000);
      }
    }, 100);

    return () => clearInterval(analysisInterval);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ marginBottom: '32px' }}>分析进度</h1>
      
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title="分析流程" bordered={false}>
            {isLoading ? (
              <Skeleton active paragraph={{ rows: 10 }} />
            ) : (
              <>
                <div style={{ marginBottom: '32px' }}>
                  <Progress 
                    percent={progress} 
                    status="active" 
                    strokeColor={{ 
                      from: '#108ee9', 
                      to: '#87d068' 
                    }} 
                    style={{ marginBottom: '24px' }}
                  />
                  
                  <Steps current={currentStep} style={{ marginBottom: '32px' }}>
                    {steps.map((step, index) => (
                      <Step 
                        key={index} 
                        title={step.title} 
                        description={currentStep >= index ? step.description : ''} 
                      />
                    ))}
                  </Steps>
                </div>
                
                <Card title="AI 思考过程" bordered={false}>
                  <div style={{ minHeight: '120px', padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
                    {isStreaming ? (
                      <>
                        <Paragraph>{aiThinking}</Paragraph>
                        {aiThinking && (
                          <Spin size="small" style={{ marginLeft: '8px' }} />
                        )}
                      </>
                    ) : progress >= 100 ? (
                      <Paragraph>分析完成！正在跳转到报告页面...</Paragraph>
                    ) : (
                      <Paragraph>准备开始分析...</Paragraph>
                    )}
                  </div>
                </Card>
              </>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Analysis;
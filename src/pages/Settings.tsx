import React, { useEffect } from 'react';
import { Card, Row, Col, Form, Input, Select, Button, Alert, Divider, message } from 'antd';

const Settings: React.FC = () => {
  const [form] = Form.useForm();

  // 从localStorage加载设置
  useEffect(() => {
    const savedSettings = localStorage.getItem('aiSettings');
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings);
        form.setFieldsValue(parsedSettings);
      } catch (error) {
        console.error('Failed to parse saved settings:', error);
      }
    }
  }, [form]);

  // 保存设置到localStorage
  const handleSave = (values: any) => {
    localStorage.setItem('aiSettings', JSON.stringify(values));
    message.success('设置已保存');
  };

  // 检查是否需要API基础URL
  const isApiBaseUrlRequired = () => {
    const aiProvider = form.getFieldValue('aiProvider');
    return aiProvider === 'Other';
  };

  return (
    <div>
      <h1>设置</h1>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title="AI 设置" bordered={false}>
            <Form form={form} layout="vertical" onFinish={handleSave}>
              <Form.Item 
                label="AI 服务商" 
                name="aiProvider" 
                rules={[{ required: true, message: '请选择AI服务商' }]}
              >
                <Select>
                  <Select.Option value="DeepSeek">DeepSeek</Select.Option>
                  <Select.Option value="OpenAI">OpenAI</Select.Option>
                  <Select.Option value="Other">其他兼容OpenAI格式的API</Select.Option>
                </Select>
              </Form.Item>
              
              <Form.Item 
                label="API Key" 
                name="apiKey" 
                rules={[{ required: true, message: '请输入API Key' }]}
              >
                <Input.Password placeholder="请输入API Key" />
              </Form.Item>
              
              <Form.Item 
                label="API 基础 URL" 
                name="apiBaseUrl"
                dependencies={['aiProvider']}
                rules={[
                  {
                    required: isApiBaseUrlRequired(),
                    message: '请输入API基础URL',
                  },
                ]}
              >
                <Input 
                  placeholder="请输入API基础URL，例如：https://api.example.com/v1" 
                  disabled={(form.getFieldValue('aiProvider') !== 'Other')}
                />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit">保存设置</Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
        
        <Col span={24}>
          <Card title="安全提示" bordered={false}>
            <Alert 
              message="安全提示" 
              description="API Key仅存储在本地浏览器的localStorage中，不会被上传到服务器。请妥善保管您的API Key，避免泄露给他人。" 
              type="warning" 
              showIcon 
            />
            <Divider />
            <Alert 
              message="使用说明" 
              description="1. 选择合适的AI服务商\n2. 输入对应的API Key\n3. 如果选择'其他兼容OpenAI格式的API'，请输入完整的API基础URL\n4. 点击保存按钮保存设置" 
              type="info" 
              showIcon 
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;
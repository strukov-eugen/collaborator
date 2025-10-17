"use client";

import { Layout, Breadcrumb, Row, Col, Form, Input, InputNumber, Button, message } from 'antd';
import CitySelector from '../components/CitySelector';
import CategorySelector from '../components/CategorySelector';
import { useState } from 'react';
import serverManager from '../ServerManager';
//import { UploadOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';

const { Header, Content, Footer } = Layout;

const AddAdPage: React.FC = () => {
  const [cityId, setCityId] = useState<number | null>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const handleSubmit = async (values: any) => {
    if (!cityId || !categoryId) {
      message.error("Оберіть місто та категорію");
      return;
    }

    const formData = new FormData();
    formData.append('city_id', cityId.toString());
    formData.append('category_id', categoryId.toString());
    formData.append('title', values.title);
    formData.append('description', values.description || '');
    formData.append('price', values.price.toString());

    if (values.image && values.image.file) {
      formData.append('image', values.image.file);
    }

    setLoading(true);
    try {
      await serverManager.post('/posts', formData); // ServerManager уже установлен на multipart/form-data через Axios
      message.success("Оголошення успішно додано!");
      form.resetFields();
      setCityId(null);
      setCategoryId(null);

      // редирект на Dashboard
      navigate('/');
    } catch (error: any) {
      console.error(error);
      // корректный вывод ошибки, если Laravel возвращает ValidationError или Exception
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Помилка при додаванні оголошення';
      message.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout className="site-layout">
        <Header className="site-layout-background" style={{ padding: 0 }} />
        <Layout style={{ padding: '0 24px 24px' }}>
          <Breadcrumb style={{ margin: '16px 0' }}>
            <Breadcrumb.Item>
                <Link to="/" className="text-blue-600 hover:underline">
                ← На головну
                </Link>
            </Breadcrumb.Item>
            <Breadcrumb.Item>Додати оголошення</Breadcrumb.Item>
          </Breadcrumb>

          <Content
            className="site-layout-background"
            style={{ padding: 24, margin: 0, minHeight: 280 }}
          >
            <div className="site-card-wrapper">
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={12}>
                  <CitySelector value={cityId} onChange={setCityId} />
                </Col>
                <Col xs={24} sm={12}>
                  <CategorySelector cityId={cityId} onChange={setCategoryId} />
                </Col>
              </Row>

              <Form form={form} layout="vertical" className="mt-6" onFinish={handleSubmit}>
                <Row gutter={16}>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Заголовок"
                      name="title"
                      rules={[{ required: true, message: 'Введіть заголовок' }]}
                    >
                      <Input placeholder="Введіть заголовок оголошення" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12}>
                    <Form.Item
                      label="Ціна"
                      name="price"
                      rules={[{ required: true, message: 'Введіть ціну' }]}
                    >
                      <InputNumber min={0} style={{ width: '100%' }} placeholder="Введіть ціну" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item label="Опис" name="description">
                  <Input.TextArea rows={4} placeholder="Опис оголошення" />
                </Form.Item>

                {/* <Form.Item label="Фото" name="image" valuePropName="file">
                  <Upload beforeUpload={() => false} listType="picture">
                    <Button icon={<UploadOutlined />}>Завантажити фото</Button>
                  </Upload>
                </Form.Item> */}

                <Form.Item>
                  <Button type="primary" htmlType="submit" loading={loading}>
                    Додати оголошення
                  </Button>
                </Form.Item>
              </Form>
            </div>
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            Ant Design ©2025 Створено з любов’ю
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default AddAdPage;
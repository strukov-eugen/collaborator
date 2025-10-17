import { Layout, Breadcrumb, Row, Col } from 'antd';

import CategorySelector from '../components/CategorySelector';
import { useState } from 'react';
import CitySelector from '../components/CitySelector';
import AdList from "../components/AdList";
import { Link } from 'react-router-dom';
import { Button } from 'antd';

const { Header, Content, Footer } = Layout;

const Dashboard = () => {
  const [cityId, setCityId] = useState<number | null>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);


  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Основной макет */}
      <Layout className="site-layout">
        {/* Шапка */}
        <Header className="site-layout-background" style={{ padding: 0 }} >

          <Row gutter={[16, 16]} className="mb-4">
            <Col xs={24}>
              <Link to="/add-ad">
                <Button type="primary">Додати оголошення</Button>
              </Link>
            </Col>
          </Row>

        </Header>
        <Layout style={{ padding: '0 24px 24px' }}>
          {/* Навигационная цепочка */}
          <Breadcrumb style={{ margin: '16px 0' }}>
            <Breadcrumb.Item></Breadcrumb.Item>
          </Breadcrumb>

          

          {/* Основное содержимое */}
          <Content
            className="site-layout-background"
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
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

              <Row gutter={[16, 16]} style={{ marginTop: 10 }}>
                <Col xs={24} sm={24}>
                <div className="mt-6">
                    <AdList cityId={cityId} categoryId={categoryId} />
                </div>
                </Col>
              </Row>

            </div>
          </Content>
          {/* Подвал */}
          <Footer style={{ textAlign: 'center' }}>
            Ant Design ©2025 Создано c любовью
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
}

export default Dashboard;

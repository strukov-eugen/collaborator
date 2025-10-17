"use client";

import React, { useEffect } from "react";
import { Card, Pagination, Spin, Row, Col, Empty } from "antd";
import { createUseAds } from "../hooks/useAdsBase";

const useAds = createUseAds();

const AdList: React.FC<{ cityId?: number | null; categoryId?: number | null }> = ({
  cityId,
  categoryId,
}) => {
  const { ads, loading, total, page, setPage, fetchAds } = useAds();

  // Подгрузка при смене города или категории
  useEffect(() => {
    if (cityId && categoryId) fetchAds(cityId, categoryId, 1);
  }, [cityId, categoryId]);

  const handlePageChange = (p: number) => {
    setPage(p);
    if (cityId && categoryId) fetchAds(cityId, categoryId, p);
  };

  if (!cityId || !categoryId) {
    return <Empty description="Оберіть місто та категорію" />;
  }

  return (
    <div className="space-y-4">
      {loading && ads.length === 0 ? (
        <div className="flex justify-center py-6">
          <Spin size="large" />
        </div>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {ads.map((ad) => (
              <Col key={ad.id} xs={24} sm={12} md={8}>
                <Card hoverable cover={<img alt={ad.title} src={ad.image} />} title={ad.title}>
                  <p>{ad.description}</p>
                  <p className="font-semibold text-blue-600">{ad.price} грн</p>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="flex justify-center mt-4">
            <Pagination
              current={page}
              total={total}
              pageSize={9}
              showSizeChanger={false}
              onChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default AdList;

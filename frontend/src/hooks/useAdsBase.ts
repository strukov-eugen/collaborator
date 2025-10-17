"use client";

import { useState } from "react";
import serverManager from "../ServerManager";

export type Ad = {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
};

export const createUseAds = () => {
  return function useAds() {
    const [ads, setAds] = useState<Ad[]>([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);

    const fetchAds = async (cityId: number, categoryId: number, pageNum: number = 1) => {
      if (!cityId || !categoryId) return;

      setLoading(true);
      try {
        const response = await serverManager.get<{ data: Ad[]; meta: { total: number; page: number } }>(
          `/posts`,
          {
            city_id: cityId,
            category_id: categoryId,
            page: pageNum,
          }
        );

        const { data, meta } = response;

        if (pageNum === 1) {
          setAds(data); // сброс при новой категории или городе
        } else {
          setAds((prev) => [...prev, ...data]); // подгрузка следующих страниц
        }

        setTotal(meta.total);
        setPage(meta.page);
      } catch (error) {
        console.error("Failed to load ads:", error);
      } finally {
        setLoading(false);
      }
    };

    return { ads, loading, total, page, setPage, fetchAds };
  };
};

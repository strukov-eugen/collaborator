// hooks/useCategoriesBase.ts
"use client";

import { useState, useRef } from "react";
import serverManager from "../ServerManager";

export type Category = {
  id: number;
  name: string;
  hasChildren: boolean;
};

export const createUseCategories = () => {
  return function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [breadcrumbs, setBreadcrumbs] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [page, setPage] = useState(1);
    const [parentId, setParentId] = useState<number | null>(null);
    const [cityId, setCityId] = useState<number | null>(null);

    // для определения, поменялись ли city/parent между вызовами
    const lastCityId = useRef<number | null>(null);
    const lastParentId = useRef<number | null>(null);

    /**
     * Низкоуровневый запрос к API
     */
    const fetchCategories = async (
      cityIdParam?: number | null,
      parentIdParam: number | null = null,
      pageParam = 1
    ): Promise<{ items: Category[]; has_more: boolean } > => {
      if (!cityIdParam) return { items: [], has_more: false };

      try {
        const qs = new URLSearchParams();
        qs.set("city_id", String(cityIdParam));
        if (parentIdParam !== null) qs.set("parent_id", String(parentIdParam));
        qs.set("page", String(pageParam));

        // Ожидаем формат { data: [...], meta: { has_more: boolean, ... } }
        const res = await serverManager.get<{ data: Array<{ id: number; name: string; has_children: boolean }>; meta: { has_more: boolean } }>(
          `/categories?${qs.toString()}`
        );

        const items = (res.data || []).map((c) => ({
          id: c.id,
          name: c.name,
          hasChildren: !!c.has_children,
        }));

        const has_more = !!(res.meta && res.meta.has_more);

        return { items, has_more };
      } catch (err) {
        console.error("fetchCategories error:", err);
        return { items: [], has_more: false };
      }
    };

    /**
     * Сбрасывает список категорий и пагинацию
     */
    const resetCategories = () => {
      setCategories([]);
      setPage(1);
      setHasMore(true);
      lastCityId.current = null;
      lastParentId.current = null;
    };

    /**
     * Основной загрузчик. Параметры:
     *  - city (если не передан, используется внутренний cityId)
     *  - parent (если не передан, используется внутренний parentId)
     *  - pageNum (если не передан, используется внутренний page)
     */
    const loadCategories = async (
      city?: number | null,
      parent: number | null = parentId,
      pageNum = page
    ) => {
      // предотвращаем повторные параллельные загрузки
      if (loading) return;
      const activeCity = city ?? cityId;
      if (!activeCity) return;

      setLoading(true);
      try {
        const { items: newCats, has_more } = await fetchCategories(activeCity, parent, pageNum);

        const cityChanged = lastCityId.current !== activeCity;
        const parentChanged = lastParentId.current !== parent;

        // если сменился город или parent либо загружаем первую страницу — сбрасываем список
        if (cityChanged || parentChanged || pageNum === 1) {
          setCategories(newCats);
        } else {
          setCategories((prev) => [...prev, ...newCats]);
        }

        // обновляем указатели состояния
        lastCityId.current = activeCity;
        lastParentId.current = parent;

        setHasMore(has_more);
        setPage(pageNum + 1);
      } finally {
        setLoading(false);
      }
    };

    /**
     * Устанавливает активный город и загружает топ-уровень категорий
     */
    const initCity = async (id: number | null) => {
      setCityId(id);
      setParentId(null);
      setBreadcrumbs([]);
      setSelectedCategory(null);
      resetCategories();
      if (id) {
        await loadCategories(id, null, 1);
      }
    };

    /** Выбор категории (из списка) */
    const handleSelect = (cat: Category) => {
      setSelectedCategory(cat);
    };

    /** Открыть подкатегории: добавляем в breadcrumbs и грузим подкатегории */
    const handleOpenSubcategory = async (cat: Category) => {
      setBreadcrumbs((prev) => [...prev, cat]);
      setParentId(cat.id);
      setPage(1);
      await loadCategories(cityId, cat.id, 1);
    };

    /** Клик по хлебным крошкам: перейти на выбранный уровень */
    const handleBreadcrumbClick = async (index: number) => {
      const newBreadcrumbs = breadcrumbs.slice(0, index + 1);
      setBreadcrumbs(newBreadcrumbs);

      const newParent = newBreadcrumbs[index]?.id ?? null;
      setParentId(newParent);
      setPage(1);
      await loadCategories(cityId, newParent, 1);
    };

    return {
      categories,
      breadcrumbs,
      selectedCategory,
      loading,
      hasMore,
      page,
      parentId,
      cityId,
      loadCategories,
      handleSelect,
      handleOpenSubcategory,
      handleBreadcrumbClick,
      initCity,
      setParentId,
      resetCategories,
      setSelectedCategory
    };
  };
};
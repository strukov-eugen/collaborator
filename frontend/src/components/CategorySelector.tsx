"use client";

import React, { useEffect, useState, useRef } from "react";
import { Spin } from "antd";
import { createUseCategories } from "../hooks/useCategoriesBase";
import InfiniteScrollContainer from "./InfiniteScrollContainer";
import { ChevronDown, ChevronUp, ChevronRight } from "./lucide-react";

const useCategories = createUseCategories();

const CategorySelector: React.FC<{
  cityId?: number | null;
  onChange?: (id: number) => void;
}> = ({ cityId, onChange }) => {
  const {
    categories,
    breadcrumbs,
    selectedCategory,
    loading,
    hasMore,
    loadCategories,
    handleSelect,
    handleOpenSubcategory,
    handleBreadcrumbClick,
    setParentId,
    parentId,
    resetCategories,
    initCity,
  } = useCategories();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cityId) {
      initCity(cityId);
    } else {
      resetCategories(); 
    }
  }, [cityId]);

  /** Клик вне селекта — закрывает список */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /** Подгрузка следующих страниц */
  const onReachEnd = async () => {
    if (cityId && hasMore && !loading) {
      await loadCategories(cityId, parentId);
    }
  };

  /** Если город не выбран — селект неактивен */
  if (!cityId) {
    return (
      <div className="relative">
        <div className="w-full border rounded-md px-3 py-2 bg-gray-50 text-gray-400 cursor-not-allowed">
          Оберіть категорію
        </div>
      </div>
    );
  }

  /** Текст при закрытом селекте */
  const displayValue =
    selectedCategory?.name ??
    (breadcrumbs.length > 0
      ? breadcrumbs.map((b) => b.name).join(" / ")
      : "Оберіть категорію");

  /** Открытие подкатегорий */
  const onOpenSubcategory = async (cat: any) => {
    if (!cityId) return;
    handleOpenSubcategory(cat);
    setParentId(cat.id);
    await loadCategories(cityId, cat.id, 1);
  };

  return (
    <div className="relative" ref={ref}>
      {/* Заголовок селекта */}
      <div
        className={`w-full border rounded-md px-3 py-2 flex justify-between items-center cursor-pointer transition-colors ${
          open ? "border-blue-500" : "border-gray-300 hover:border-gray-400"
        }`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span
          className={`truncate ${
            !selectedCategory ? "text-gray-400" : "text-gray-800"
          }`}
        >
          {displayValue}
        </span>
        {open ? (
          <ChevronUp className="text-gray-500 w-4 h-4" />
        ) : (
          <ChevronDown className="text-gray-500 w-4 h-4" />
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg">
          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 border-b p-2 bg-gray-50 text-sm text-gray-700">
              {breadcrumbs.map((bc, idx) => (
                <span key={bc.id} className="flex items-center">
                  <span
                    onClick={() => handleBreadcrumbClick(idx)}
                    className="cursor-pointer hover:underline hover:text-blue-600"
                  >
                    {bc.name}
                  </span>
                  {idx < breadcrumbs.length - 1 && (
                    <span className="mx-1">→</span>
                  )}
                </span>
              ))}
            </div>
          )}

          {/* Список категорий */}
          <InfiniteScrollContainer onReachEnd={onReachEnd} className="max-h-60">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`flex justify-between items-center px-3 py-2 cursor-pointer transition-colors ${
                  selectedCategory?.id === cat.id
                    ? "bg-blue-100"
                    : "hover:bg-blue-50"
                }`}
              >
                {/* Клик по названию — выбрать категорию */}
                <span
                  className="flex-1 truncate"
                  onClick={() => {
                    handleSelect(cat);
                    onChange?.(cat.id);
                    setOpen(false);
                  }}
                >
                  {cat.name}
                </span>

                {/* Клик по стрелке — открыть подкатегории */}
                {cat.hasChildren && (
                  <span
                    className="text-gray-400 hover:text-blue-600 px-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenSubcategory(cat);
                    }}
                  >
                    <ChevronRight size={16} />
                  </span>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-center py-2">
                <Spin size="small" />
              </div>
            )}
          </InfiniteScrollContainer>
        </div>
      )}
    </div>
  );
};

export default CategorySelector;
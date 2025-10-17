"use client";

import React, { useEffect, useState } from "react";
import { Select } from "antd";
import serverManager from "../ServerManager";
import type { City } from "../types";

type CitySelectorProps = {
  value?: number | null;
  onChange: (cityId: number | null) => void;
};

const CitySelector: React.FC<CitySelectorProps> = ({ value, onChange }) => {

  const [cities, setCities] = useState<City[]>([]);

  useEffect(() => {
      fetchCities()
  }, []);

  const fetchCities = async () => {
    try {
      const response = await serverManager.get<{ id: number; name: string }[]>(`/cities`);
      setCities(
        response.map((city: any) => ({
          id: city.id,
          name: city.name,
        }))
      );
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  return (
    <Select
      style={{ width: "100%" }}
      placeholder="Оберіть місто"
      value={value ?? undefined}
      onChange={onChange}
      allowClear
    >
      {cities.map((city) => (
        <Select.Option key={city.id} value={city.id}>
          {city.name}
        </Select.Option>
      ))}
    </Select>
  );
};

export default CitySelector;
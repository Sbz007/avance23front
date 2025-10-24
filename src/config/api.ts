// src/config/api.ts

export const API_URL = import.meta.env.VITE_API_URL || "https://web-production-94c9.up.railway.app";

export const API_ENDPOINTS = {
  UPLOAD_DATASET: `${API_URL}/upload_csv`, // endpoint Flask para subir y crear tablas
  GET_TABLES: `${API_URL}/tables`,
  GET_DATASET: (tableName: string) => `${API_URL}/dataset/${tableName}`,
};

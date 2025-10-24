import axios from "axios";

const API_BASE_URL = "http://localhost:5000"; // 🔥 Asegúrate de que sea el mismo puerto del backend

export const datasetService = {
  async createTable({ tableName, headers, rows }: { tableName: string; headers: string[]; rows: any[] }) {
    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, {
        tableName,
        headers,
        rows,
      });
      console.log("✅ Dataset enviado correctamente:", response.data);
      return response.data;
    } catch (error: any) {
      console.error("❌ Error enviando dataset:", error);
      throw new Error(error.response?.data?.error || "Error al subir el dataset");
    }
  },
};

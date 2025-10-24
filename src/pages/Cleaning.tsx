import { useState, useEffect } from "react";
import { Sparkles, AlertCircle, CheckCircle, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const API_URL = "https://web-production-94c9.up.railway.app"; // Ajusta según tu backend

const Cleaning = () => {
  const [columns, setColumns] = useState([]);
  const [issues, setIssues] = useState([]);
  const [dataset, setDataset] = useState({ name: "Dataset", rows: 0, columns: 0 });
  const [loading, setLoading] = useState(false);

  // 📊 Cargar análisis inicial
  const fetchAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/analyze_data`);
      if (!res.ok) throw new Error("Error cargando análisis de datos.");
      const data = await res.json();

      setColumns(data.columns || []);
      setIssues(data.issues || []);
      setDataset({
        name: data.table_name || "Dataset",
        rows: data.row_count || 0,
        columns: data.column_count || 0,
      });
    } catch (err) {
      console.error("Error cargando análisis:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  // 🧹 Limpieza completa o por columna
  const handleCleanAction = async (action) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/clean_data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });

      if (!res.ok) throw new Error("Error en la respuesta del backend.");

      const data = await res.json();
      alert(data.message || "Limpieza completada correctamente ✅");

      // 🔁 Recargar datos limpios
      await fetchAnalysis();
    } catch (err) {
      alert("Error ejecutando limpieza: " + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ Eliminar columna visualmente
  const handleDeleteColumn = (colName) => {
    if (!window.confirm(`¿Seguro que deseas eliminar la columna '${colName}' del análisis?`)) return;
    setColumns((prev) => prev.filter((col) => col.name !== colName));
  };

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">Limpieza de Datos</h1>
        <p className="text-muted-foreground">
          Detecta y corrige problemas en tus datasets usando Pandas y NumPy
        </p>
      </div>

      {/* Tarjetas de Problemas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {issues.map((issue, i) => (
          <Card
            key={i}
            className="p-6 bg-gradient-card border-border/50 hover:shadow-glow transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">{issue.type}</p>
                <p className="text-3xl font-bold text-foreground mt-1">{issue.count}</p>
              </div>
              <AlertCircle
                className={`w-5 h-5 ${
                  issue.severity === "high"
                    ? "text-destructive"
                    : issue.severity === "medium"
                    ? "text-yellow-500"
                    : "text-primary"
                }`}
              />
            </div>
            <Badge
              variant={issue.severity === "high" ? "destructive" : "secondary"}
              className="text-xs"
            >
              {issue.severity === "high"
                ? "Crítico"
                : issue.severity === "medium"
                ? "Moderado"
                : "Bajo"}
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">
              {issue.affectedColumns?.length || 0} columnas afectadas
            </p>
          </Card>
        ))}
      </div>

      {/* Análisis de Columnas */}
      <Card className="p-8 bg-gradient-card border-border/50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Análisis de Columnas</h3>
              <p className="text-sm text-muted-foreground">
                Dataset: <strong>{dataset.name}</strong> ({dataset.rows.toLocaleString()} filas ×{" "}
                {dataset.columns} columnas)
              </p>
            </div>
          </div>
          <Button
            disabled={loading}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            onClick={() => handleCleanAction("clean_all")}
          >
            {loading ? "Limpiando..." : "Limpiar Todo"}
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Columna
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Tipo
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Nulos
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Estado
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {columns.map((col, i) => (
                <tr
                  key={i}
                  className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div>
                      <span className="font-medium text-foreground">{col.name}</span>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {col.unique} valores únicos
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="outline" className="text-xs">
                      {col.type}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <div>
                      <span
                        className={
                          col.nulls > 0
                            ? "text-destructive font-semibold"
                            : "text-primary"
                        }
                      >
                        {col.nulls}
                      </span>
                      {col.nullPercentage > 0 && (
                        <p className="text-xs text-muted-foreground">
                          ({col.nullPercentage.toFixed(2)}%)
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {col.status === "clean" && (
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">Limpio</span>
                      </div>
                    )}
                    {col.status === "warning" && (
                      <div className="flex items-center gap-2 text-yellow-500">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm">Advertencia</span>
                      </div>
                    )}
                    {col.status === "error" && (
                      <div className="flex items-center gap-2 text-destructive">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm">Error</span>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs"
                        onClick={() => handleCleanAction(`clean_${col.name}`)}
                        disabled={loading}
                      >
                        Corregir
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-xs"
                        onClick={() => handleDeleteColumn(col.name)}
                        disabled={loading}
                      >
                        <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Cleaning;

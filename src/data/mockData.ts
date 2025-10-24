// Datos simulados para probar el sistema ML Pipeline

export interface Dataset {
  id: string;
  name: string;
  rows: number;
  columns: number;
  size: string;
  uploadDate: string;
  status: "processing" | "ready" | "cleaning" | "error";
}

export interface DataColumn {
  name: string;
  type: string;
  nulls: number;
  nullPercentage: number;
  duplicates: number;
  unique: number;
  mean?: number;
  std?: number;
  min?: number;
  max?: number;
  status: "clean" | "warning" | "error";
}

export interface CleaningIssue {
  type: string;
  count: number;
  severity: "high" | "medium" | "low";
  affectedColumns: string[];
}

export interface TrainedModel {
  id: string;
  name: string;
  framework: "PyTorch" | "Scikit-learn" | "TensorFlow";
  modelType: string;
  accuracy: number;
  loss: number;
  trainingDate: string;
  epochs: number;
  status: "training" | "completed" | "deployed" | "failed";
  trainingTime: string;
}

export interface TrainingLog {
  epoch: number;
  loss: number;
  accuracy: number;
  valLoss: number;
  valAccuracy: number;
  timestamp: string;
}

// Datasets simulados
export const mockDatasets: Dataset[] = [
  {
    id: "ds_001",
    name: "customer_purchases_2024.csv",
    rows: 15847,
    columns: 12,
    size: "2.4 MB",
    uploadDate: "2024-10-10T10:30:00Z",
    status: "ready"
  },
  {
    id: "ds_002",
    name: "sales_forecast_data.xlsx",
    rows: 8234,
    columns: 8,
    size: "1.8 MB",
    uploadDate: "2024-10-09T14:22:00Z",
    status: "cleaning"
  },
  {
    id: "ds_003",
    name: "user_behavior_analytics.json",
    rows: 45123,
    columns: 18,
    size: "5.2 MB",
    uploadDate: "2024-10-08T09:15:00Z",
    status: "ready"
  },
  {
    id: "ds_004",
    name: "product_inventory.parquet",
    rows: 3456,
    columns: 15,
    size: "890 KB",
    uploadDate: "2024-10-07T16:45:00Z",
    status: "processing"
  }
];

// Dataset actual seleccionado para limpieza
export const currentDataset: Dataset = mockDatasets[0];

// Columnas del dataset actual
export const mockColumns: DataColumn[] = [
  {
    name: "customer_id",
    type: "int64",
    nulls: 0,
    nullPercentage: 0,
    duplicates: 23,
    unique: 15824,
    status: "warning"
  },
  {
    name: "email",
    type: "string",
    nulls: 234,
    nullPercentage: 1.48,
    duplicates: 45,
    unique: 15568,
    status: "warning"
  },
  {
    name: "age",
    type: "int64",
    nulls: 567,
    nullPercentage: 3.58,
    duplicates: 0,
    unique: 73,
    mean: 34.5,
    std: 12.3,
    min: 18,
    max: 85,
    status: "error"
  },
  {
    name: "purchase_date",
    type: "datetime64",
    nulls: 12,
    nullPercentage: 0.08,
    duplicates: 1234,
    unique: 14589,
    status: "clean"
  },
  {
    name: "amount",
    type: "float64",
    nulls: 891,
    nullPercentage: 5.62,
    duplicates: 0,
    unique: 15234,
    mean: 127.45,
    std: 89.34,
    min: 5.99,
    max: 999.99,
    status: "error"
  },
  {
    name: "product_category",
    type: "string",
    nulls: 156,
    nullPercentage: 0.98,
    duplicates: 0,
    unique: 12,
    status: "warning"
  },
  {
    name: "payment_method",
    type: "string",
    nulls: 0,
    nullPercentage: 0,
    duplicates: 0,
    unique: 5,
    status: "clean"
  },
  {
    name: "discount_applied",
    type: "bool",
    nulls: 234,
    nullPercentage: 1.48,
    duplicates: 0,
    unique: 2,
    status: "warning"
  },
  {
    name: "shipping_cost",
    type: "float64",
    nulls: 1023,
    nullPercentage: 6.46,
    duplicates: 145,
    unique: 234,
    mean: 15.99,
    std: 8.45,
    min: 0,
    max: 49.99,
    status: "error"
  },
  {
    name: "customer_rating",
    type: "float64",
    nulls: 2345,
    nullPercentage: 14.8,
    duplicates: 0,
    unique: 51,
    mean: 4.2,
    std: 0.9,
    min: 1.0,
    max: 5.0,
    status: "error"
  }
];

// Problemas de limpieza detectados
export const mockCleaningIssues: CleaningIssue[] = [
  {
    type: "Valores Nulos",
    count: 5462,
    severity: "high",
    affectedColumns: ["age", "amount", "shipping_cost", "customer_rating", "email"]
  },
  {
    type: "Duplicados",
    count: 1447,
    severity: "medium",
    affectedColumns: ["customer_id", "email", "purchase_date"]
  },
  {
    type: "Outliers Detectados",
    count: 234,
    severity: "medium",
    affectedColumns: ["amount", "age", "shipping_cost"]
  },
  {
    type: "Tipos Incorrectos",
    count: 89,
    severity: "high",
    affectedColumns: ["purchase_date", "age"]
  },
  {
    type: "Valores Inconsistentes",
    count: 156,
    severity: "low",
    affectedColumns: ["product_category", "payment_method"]
  }
];

// Modelos entrenados
export const mockTrainedModels: TrainedModel[] = [
  {
    id: "model_001",
    name: "Sales Predictor v3",
    framework: "PyTorch",
    modelType: "LSTM Neural Network",
    accuracy: 96.8,
    loss: 0.187,
    trainingDate: "2024-10-09T15:30:00Z",
    epochs: 150,
    status: "deployed",
    trainingTime: "2h 34m"
  },
  {
    id: "model_002",
    name: "Customer Segmentation",
    framework: "Scikit-learn",
    modelType: "K-Means Clustering",
    accuracy: 94.2,
    loss: 0.234,
    trainingDate: "2024-10-08T11:20:00Z",
    epochs: 100,
    status: "completed",
    trainingTime: "45m"
  },
  {
    id: "model_003",
    name: "Churn Prediction Model",
    framework: "PyTorch",
    modelType: "Random Forest",
    accuracy: 92.5,
    loss: 0.298,
    trainingDate: "2024-10-07T09:15:00Z",
    epochs: 80,
    status: "completed",
    trainingTime: "1h 12m"
  },
  {
    id: "model_004",
    name: "Price Optimization",
    framework: "TensorFlow",
    modelType: "Deep Neural Network",
    accuracy: 95.3,
    loss: 0.213,
    trainingDate: "2024-10-06T14:00:00Z",
    epochs: 120,
    status: "deployed",
    trainingTime: "3h 8m"
  },
  {
    id: "model_005",
    name: "Anomaly Detector v2",
    framework: "PyTorch",
    modelType: "Autoencoder",
    accuracy: 91.7,
    loss: 0.321,
    trainingDate: "2024-10-05T10:45:00Z",
    epochs: 200,
    status: "completed",
    trainingTime: "4h 22m"
  }
];

// Modelo actual en entrenamiento
export const currentTrainingModel: TrainedModel = {
  id: "model_006",
  name: "Recommendation Engine",
  framework: "PyTorch",
  modelType: "Collaborative Filtering",
  accuracy: 87.4,
  loss: 0.428,
  trainingDate: new Date().toISOString(),
  epochs: 100,
  status: "training",
  trainingTime: "estimado: 1h 45m"
};

// Logs de entrenamiento
export const mockTrainingLogs: TrainingLog[] = [
  { epoch: 87, loss: 0.428, accuracy: 0.874, valLoss: 0.445, valAccuracy: 0.869, timestamp: "14:32:45" },
  { epoch: 86, loss: 0.433, accuracy: 0.871, valLoss: 0.448, valAccuracy: 0.866, timestamp: "14:31:42" },
  { epoch: 85, loss: 0.438, accuracy: 0.868, valLoss: 0.452, valAccuracy: 0.863, timestamp: "14:30:39" },
  { epoch: 84, loss: 0.443, accuracy: 0.865, valLoss: 0.456, valAccuracy: 0.860, timestamp: "14:29:36" },
  { epoch: 83, loss: 0.448, accuracy: 0.862, valLoss: 0.460, valAccuracy: 0.857, timestamp: "14:28:33" },
  { epoch: 82, loss: 0.453, accuracy: 0.859, valLoss: 0.464, valAccuracy: 0.854, timestamp: "14:27:30" },
  { epoch: 81, loss: 0.458, accuracy: 0.856, valLoss: 0.468, valAccuracy: 0.851, timestamp: "14:26:27" },
  { epoch: 80, loss: 0.463, accuracy: 0.853, valLoss: 0.472, valAccuracy: 0.848, timestamp: "14:25:24" }
];

// Flujo de trabajo reciente
export const mockRecentWorkflow = [
  { 
    id: "wf_001",
    datasetName: "customer_purchases_2024.csv", 
    status: "Procesando", 
    time: "Hace 5 min",
    step: "Limpieza de datos"
  },
  { 
    id: "wf_002",
    datasetName: "sales_forecast_data.xlsx", 
    status: "Completado", 
    time: "Hace 2 horas",
    step: "Entrenamiento finalizado"
  },
  { 
    id: "wf_003",
    datasetName: "user_behavior_analytics.json", 
    status: "Entrenando", 
    time: "Hace 4 horas",
    step: "Época 45/100"
  },
  { 
    id: "wf_004",
    datasetName: "product_inventory.parquet", 
    status: "Error", 
    time: "Hace 1 día",
    step: "Validación de esquema"
  }
];

// Estadísticas del dashboard
export const mockDashboardStats = {
  activeDatasets: mockDatasets.filter(d => d.status === 'ready').length,
  totalDatasets: mockDatasets.length,
  cleanDataPercentage: 96.8,
  trainedModels: mockTrainedModels.filter(m => m.status === 'completed' || m.status === 'deployed').length,
  averageAccuracy: mockTrainedModels.reduce((acc, m) => acc + m.accuracy, 0) / mockTrainedModels.length,
  modelsInProduction: mockTrainedModels.filter(m => m.status === 'deployed').length
};

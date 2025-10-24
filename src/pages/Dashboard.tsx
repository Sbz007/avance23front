import { Database, FileCheck, Brain, TrendingUp } from "lucide-react";
import StatCard from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockDashboardStats, mockRecentWorkflow, mockTrainedModels } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const deployedModels = mockTrainedModels.filter(m => m.status === 'deployed');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">Panel de Control</h1>
        <p className="text-muted-foreground">Gestiona tus pipelines de datos y modelos ML</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Datasets Activos"
          value={mockDashboardStats.activeDatasets}
          icon={Database}
          trend={`${mockDashboardStats.activeDatasets} total`}
        />
        <StatCard
          title="Datos Limpios"
          value={`${mockDashboardStats.cleanDataPercentage.toFixed(1)}%`}
          icon={FileCheck}
          trend="Óptimo"
        />
        <StatCard
          title="Modelos Entrenados"
          value={mockDashboardStats.trainedModels}
          icon={Brain}
          trend={`${mockDashboardStats.modelsInProduction} en producción`}
        />
        <StatCard
          title="Precisión Promedio"
          value={`${mockDashboardStats.averageAccuracy.toFixed(1)}%`}
          icon={TrendingUp}
          trend="+2.3% vs mes anterior"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-card border-border/50">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Flujo de Trabajo Reciente</h3>
          <div className="space-y-4">
            {mockRecentWorkflow.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                <div>
                  <p className="font-medium text-foreground">{item.datasetName}</p>
                  <p className="text-xs text-muted-foreground">{item.time} • {item.step}</p>
                </div>
                <span className={`px-3 py-1 text-xs rounded-full ${
                  item.status === 'Error' ? 'bg-destructive/10 text-destructive' :
                  item.status === 'Completado' ? 'bg-primary/10 text-primary' :
                  'bg-yellow-500/10 text-yellow-500'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-gradient-card border-border/50">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Modelos en Producción</h3>
          <div className="space-y-4">
            {deployedModels.map((model) => (
              <div key={model.id} className="p-4 rounded-lg bg-secondary/50 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-foreground">{model.name}</p>
                  <span className="text-sm text-primary font-semibold">{model.accuracy.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{model.framework} • {model.modelType}</p>
                  <p className="text-xs text-muted-foreground">{model.trainingTime}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-8 bg-gradient-card border-border/50 text-center">
        <h3 className="text-2xl font-semibold mb-3 text-foreground">¿Listo para comenzar?</h3>
        <p className="text-muted-foreground mb-6">
          Carga tus datos, límpialos y entrena modelos de machine learning con facilidad
        </p>
        <Button 
          onClick={() => navigate('/upload')}
          className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
        >
          Cargar Datos
        </Button>
      </Card>
    </div>
  );
};

export default Dashboard;

import { Brain, Play, Save, Download, Pause } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { currentTrainingModel, mockTrainingLogs, mockTrainedModels } from "@/data/mockData";

const Training = () => {
  const currentEpoch = 87;
  const totalEpochs = currentTrainingModel.epochs;
  const progress = (currentEpoch / totalEpochs) * 100;

  const handleTrain = () => {
    toast.success("Entrenamiento iniciado con éxito");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">Entrenamiento de Modelos</h1>
        <p className="text-muted-foreground">
          Entrena modelos ML con PyTorch, Scikit-learn y procesa datos con Pandas & NumPy
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Panel Izquierdo: Configuración */}
        <Card className="p-8 bg-gradient-card border-border/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Configuración del Modelo</h3>
              <p className="text-sm text-muted-foreground">Selecciona framework y parámetros</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Framework */}
            <div>
              <Label htmlFor="framework" className="text-foreground mb-2 block">
                Framework
              </Label>
              <select
                id="framework"
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option>PyTorch</option>
                <option>Scikit-learn</option>
                <option>TensorFlow</option>
              </select>
            </div>

            {/* Tipo de Modelo */}
            <div>
              <Label htmlFor="model-type" className="text-foreground mb-2 block">
                Tipo de Modelo
              </Label>
              <select
                id="model-type"
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <optgroup label="Scikit-learn">
                  <option>Linear Regression</option>
                  <option>Logistic Regression</option>
                  <option>Random Forest Classifier</option>
                  <option>Random Forest Regressor</option>
                  <option>Support Vector Machine (SVM)</option>
                  <option>K-Nearest Neighbors (KNN)</option>
                  <option>Decision Tree</option>
                  <option>Gradient Boosting</option>
                  <option>XGBoost</option>
                  <option>AdaBoost</option>
                </optgroup>
                <optgroup label="PyTorch">
                  <option>Feed-Forward Neural Network</option>
                  <option>Convolutional Neural Network (CNN)</option>
                  <option>Recurrent Neural Network (RNN)</option>
                  <option>Long Short-Term Memory (LSTM)</option>
                  <option>Transformer</option>
                  <option>Autoencoder</option>
                  <option>Generative Adversarial Network (GAN)</option>
                </optgroup>
              </select>
            </div>

            {/* Parámetros */}
            <div>
              <Label htmlFor="epochs" className="text-foreground mb-2 block">
                Épocas
              </Label>
              <input
                id="epochs"
                type="number"
                defaultValue={100}
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <Label htmlFor="learning-rate" className="text-foreground mb-2 block">
                Learning Rate
              </Label>
              <input
                id="learning-rate"
                type="number"
                step="0.0001"
                defaultValue={0.001}
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <Label htmlFor="batch-size" className="text-foreground mb-2 block">
                Batch Size
              </Label>
              <input
                id="batch-size"
                type="number"
                defaultValue={32}
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <Button
              onClick={handleTrain}
              className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              <Play className="w-4 h-4 mr-2" />
              Iniciar Entrenamiento
            </Button>
          </div>
        </Card>

        {/* Panel Derecho: Progreso y Logs */}
        <div className="space-y-6">
          <Card className="p-8 bg-gradient-card border-border/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Estado del Entrenamiento</h3>
              <Button size="sm" variant="outline">
                <Pause className="w-4 h-4 mr-2" />
                Pausar
              </Button>
            </div>

            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <p className="text-sm font-medium text-foreground mb-1">
                  Modelo: {currentTrainingModel.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {currentTrainingModel.modelType} • {currentTrainingModel.framework}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Progreso</span>
                  <span className="text-sm font-medium text-primary">{progress.toFixed(0)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="text-xs text-muted-foreground mb-1">Época Actual</p>
                  <p className="text-2xl font-bold text-foreground">
                    {currentEpoch}/{totalEpochs}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="text-xs text-muted-foreground mb-1">Loss</p>
                  <p className="text-2xl font-bold text-foreground">
                    {currentTrainingModel.loss.toFixed(3)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="text-xs text-muted-foreground mb-1">Accuracy</p>
                  <p className="text-2xl font-bold text-primary">
                    {currentTrainingModel.accuracy.toFixed(1)}%
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="text-xs text-muted-foreground mb-1">Tiempo Restante</p>
                  <p className="text-lg font-bold text-foreground">23m</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Logs de Entrenamiento</p>
                <div className="p-4 rounded-lg bg-secondary/50 font-mono text-xs text-muted-foreground max-h-[200px] overflow-y-auto space-y-1">
                  {mockTrainingLogs.map((log, i) => (
                    <p key={i}>
                      [{log.timestamp}] Epoch {log.epoch}/{totalEpochs} - loss:{" "}
                      {log.loss.toFixed(3)} - acc: {log.accuracy.toFixed(3)} - val_loss:{" "}
                      {log.valLoss.toFixed(3)} - val_acc: {log.valAccuracy.toFixed(3)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card border-border/50">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Acciones del Modelo</h3>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Guardar
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Modelos Guardados */}
      <Card className="p-8 bg-gradient-card border-border/50">
        <h3 className="text-xl font-semibold mb-6 text-foreground">Modelos Guardados</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockTrainedModels.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-lg bg-secondary/50 space-y-3 hover:shadow-glow transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-foreground text-sm">{model.name}</h4>
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    model.status === "deployed"
                      ? "bg-primary/10 text-primary"
                      : model.status === "completed"
                      ? "bg-green-500/10 text-green-500"
                      : model.status === "training"
                      ? "bg-yellow-500/10 text-yellow-500"
                      : "bg-destructive/10 text-destructive"
                  }`}
                >
                  {model.status === "deployed"
                    ? "Producción"
                    : model.status === "completed"
                    ? "Listo"
                    : model.status === "training"
                    ? "Entrenando"
                    : "Error"}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Accuracy</span>
                  <span className="text-sm font-bold text-primary">
                    {model.accuracy.toFixed(1)}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Loss</span>
                  <span className="text-xs text-foreground">{model.loss.toFixed(3)}</span>
                </div>
                <p className="text-xs text-muted-foreground pt-1">
                  {model.framework} • {model.modelType}
                </p>
                <p className="text-xs text-muted-foreground">
                  {model.epochs} épocas • {model.trainingTime}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(model.trainingDate).toLocaleDateString("es-ES")}
                </p>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1 text-xs">
                  Cargar
                </Button>
                <Button size="sm" variant="ghost" className="text-xs">
                  <Download className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Training;

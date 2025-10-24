import { Settings as SettingsIcon, Database, Lock, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

const Settings = () => {
  const handleSave = () => {
    toast.success("Configuración guardada exitosamente");
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">Configuración</h1>
        <p className="text-muted-foreground">Gestiona conexiones y preferencias del sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-8 bg-gradient-card border-border/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Database className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Conexión Backend</h3>
              <p className="text-sm text-muted-foreground">API y base de datos</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="api-url" className="text-foreground mb-2 block">URL del API</Label>
              <Input 
                id="api-url"
                placeholder="https://api.example.com"
                className="bg-secondary border-border text-foreground"
                defaultValue="https://ml-backend.example.com/api"
              />
            </div>

            <div>
              <Label htmlFor="api-key" className="text-foreground mb-2 block">API Key</Label>
              <Input 
                id="api-key"
                type="password"
                placeholder="••••••••••••••••"
                className="bg-secondary border-border text-foreground"
              />
            </div>

            <div>
              <Label htmlFor="db-connection" className="text-foreground mb-2 block">Database Connection String</Label>
              <textarea 
                id="db-connection"
                placeholder="postgresql://user:password@host:port/database"
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-[80px]"
              />
            </div>

            <Button onClick={handleSave} className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
              Guardar Conexión
            </Button>
          </div>
        </Card>

        <Card className="p-8 bg-gradient-card border-border/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Preferencias de Procesamiento</h3>
              <p className="text-sm text-muted-foreground">Configuración de ejecución</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Auto-guardar modelos</p>
                <p className="text-xs text-muted-foreground">Guardar automáticamente después del entrenamiento</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">GPU Acceleration</p>
                <p className="text-xs text-muted-foreground">Usar GPU para entrenamientos (CUDA)</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Validación automática</p>
                <p className="text-xs text-muted-foreground">Validar datos antes de procesarlos</p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
              <div>
                <p className="font-medium text-foreground">Logs detallados</p>
                <p className="text-xs text-muted-foreground">Mostrar información de debug</p>
              </div>
              <Switch />
            </div>

            <div>
              <Label htmlFor="max-workers" className="text-foreground mb-2 block">Workers Paralelos</Label>
              <input 
                id="max-workers"
                type="number"
                defaultValue={4}
                className="w-full px-4 py-2 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-8 bg-gradient-card border-border/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">Credenciales de Servicios</h3>
            <p className="text-sm text-muted-foreground">Claves para servicios externos</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="aws-key" className="text-foreground mb-2 block">AWS Access Key</Label>
            <Input 
              id="aws-key"
              type="password"
              placeholder="••••••••••••••••"
              className="bg-secondary border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="aws-secret" className="text-foreground mb-2 block">AWS Secret Key</Label>
            <Input 
              id="aws-secret"
              type="password"
              placeholder="••••••••••••••••"
              className="bg-secondary border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="azure-key" className="text-foreground mb-2 block">Azure API Key</Label>
            <Input 
              id="azure-key"
              type="password"
              placeholder="••••••••••••••••"
              className="bg-secondary border-border text-foreground"
            />
          </div>

          <div>
            <Label htmlFor="gcp-key" className="text-foreground mb-2 block">GCP Service Account</Label>
            <Input 
              id="gcp-key"
              type="password"
              placeholder="••••••••••••••••"
              className="bg-secondary border-border text-foreground"
            />
          </div>
        </div>

        <Button onClick={handleSave} className="w-full mt-6 bg-gradient-primary hover:shadow-glow transition-all duration-300">
          Actualizar Credenciales
        </Button>
      </Card>
    </div>
  );
};

export default Settings;

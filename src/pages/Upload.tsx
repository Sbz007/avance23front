import { useState } from "react";
import { Upload as UploadIcon, File, CheckCircle2, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useNavigate } from "react-router-dom";

const Upload = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      toast.success("Archivos seleccionados correctamente");
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Por favor selecciona archivos primero");
      return;
    }

    setLoading(true);

    try {
      for (const file of files) {
        await processFile(file);
      }
      setFiles([]);
      setShowSuccessDialog(true);
    } catch (error: any) {
      toast.error(error.message || "Error al cargar los archivos");
    } finally {
      setLoading(false);
    }
  };

  const processFile = async (file: File): Promise<void> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("https://web-production-94c9.up.railway.app/upload_csv", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al subir el archivo");
      }

      toast.success(`✅ ${file.name} cargado correctamente`);
    } catch (error: any) {
      console.error(error);
      toast.error(`Error al subir ${file.name}: ${error.message}`);
      throw error;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 text-foreground">Cargar Datos</h1>
        <p className="text-muted-foreground">Importa tus datasets desde archivos locales o fuentes externas</p>
      </div>

      <Card className="p-8 bg-gradient-card border-border/50 max-w-4xl mx-auto">
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <UploadIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Carga de Archivos</h3>
              <p className="text-sm text-muted-foreground">CSV, Excel, JSON, Parquet</p>
            </div>
          </div>

          <div className="border-2 border-dashed border-border rounded-xl p-16 text-center hover:border-primary/50 transition-colors bg-secondary/20">
            <UploadIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground mb-2 text-lg">Arrastra archivos aquí o</p>
            <Label htmlFor="file-upload" className="cursor-pointer">
              <span className="text-primary hover:text-primary-glow underline text-lg font-medium">
                selecciona archivos
              </span>
            </Label>
            <Input
              id="file-upload"
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              accept=".csv,.xlsx,.json,.parquet"
            />
            <p className="text-xs text-muted-foreground mt-4">
              Formatos soportados: CSV, Excel, JSON, Parquet
            </p>
          </div>

          {files.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground">Archivos seleccionados:</p>
              <div className="space-y-2">
                {files.map((file, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors"
                  >
                    <File className="w-5 h-5 text-primary" />
                    <span className="text-sm text-foreground flex-1 font-medium">{file.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(2)} KB
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <Button
            onClick={handleUpload}
            disabled={loading || files.length === 0}
            className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 h-12 text-base font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Cargando archivos...
              </>
            ) : (
              <>
                <UploadIcon className="w-5 h-5 mr-2" />
                Cargar al Sistema
              </>
            )}
          </Button>
        </div>
      </Card>

      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-foreground">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              ¡Archivos cargados exitosamente!
            </AlertDialogTitle>
            <AlertDialogDescription>
              Los archivos han sido procesados y están listos para ser limpiados y analizados.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              onClick={() => {
                setShowSuccessDialog(false);
                navigate("/cleaning");
              }}
              className="bg-gradient-primary hover:shadow-glow"
            >
              Ir a visualizar datos
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Upload;
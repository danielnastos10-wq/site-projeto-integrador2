import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Upload, ImageIcon } from "lucide-react";

const EpiRegister = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    tipoEquipamento: "",
    modoUtilizacao: "",
    fabricante: "",
    prazoValidadeCA: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    toast({
      title: "EPI cadastrado!",
      description: "Equipamento registrado com sucesso no sistema.",
    });

    navigate("/stock");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 bg-muted/30">
        <div className="container max-w-3xl">
          <Card className="shadow-elevated">
            <CardHeader>
              <CardTitle className="text-3xl">Registro de EPI</CardTitle>
              <CardDescription>
                Cadastre um novo Equipamento de Proteção Individual no sistema.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="tipoEquipamento">Tipo de Equipamento *</Label>
                    <Input
                      id="tipoEquipamento"
                      name="tipoEquipamento"
                      placeholder="Ex: Capacete, Luvas, Óculos..."
                      value={formData.tipoEquipamento}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fabricante">Fabricante *</Label>
                    <Input
                      id="fabricante"
                      name="fabricante"
                      value={formData.fabricante}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="modoUtilizacao">Modo de Utilização *</Label>
                    <Textarea
                      id="modoUtilizacao"
                      name="modoUtilizacao"
                      placeholder="Descreva como utilizar este equipamento..."
                      value={formData.modoUtilizacao}
                      onChange={handleChange}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="prazoValidadeCA">Prazo de Validade CA *</Label>
                    <Input
                      id="prazoValidadeCA"
                      name="prazoValidadeCA"
                      type="date"
                      value={formData.prazoValidadeCA}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fotoEquipamento">Foto do Equipamento</Label>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Input
                          id="fotoEquipamento"
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  {imagePreview && (
                    <div className="mt-4 p-4 border rounded-lg bg-muted/50">
                      <div className="flex items-start gap-4">
                        <ImageIcon className="w-5 h-5 text-primary mt-1" />
                        <div className="flex-1">
                          <p className="text-sm font-medium mb-2">Preview da imagem:</p>
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="max-w-full h-auto rounded-lg max-h-64 object-cover shadow-card"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  {!imagePreview && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                      <Upload className="w-4 h-4" />
                      <span>Selecione uma imagem do equipamento</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="flex-1">
                    Cadastrar EPI
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/")}
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EpiRegister;

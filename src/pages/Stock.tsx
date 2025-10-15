import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Package, TrendingUp, AlertTriangle, CheckCircle2, Search } from "lucide-react";

const Stock = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock data - em produção viria de um backend
  const stockItems = [
    {
      id: 1,
      tipo: "Capacete de Segurança",
      quantidade: 45,
      destinatario: "Setor de Construção",
      validade: "2025-12-31",
      status: "adequado",
    },
    {
      id: 2,
      tipo: "Luvas de Proteção",
      quantidade: 12,
      destinatario: "Setor Industrial",
      validade: "2025-08-15",
      status: "baixo",
    },
    {
      id: 3,
      tipo: "Óculos de Segurança",
      quantidade: 8,
      destinatario: "Laboratório",
      validade: "2025-06-20",
      status: "critico",
    },
    {
      id: 4,
      tipo: "Protetor Auricular",
      quantidade: 67,
      destinatario: "Setor de Manutenção",
      validade: "2026-03-10",
      status: "adequado",
    },
  ];

  const filteredItems = stockItems.filter((item) =>
    item.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.destinatario.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalItems = stockItems.reduce((acc, item) => acc + item.quantidade, 0);
  const itemsAbaixoMinimo = stockItems.filter((item) => item.quantidade < 15).length;
  const itemsProximosVencimento = stockItems.filter((item) => {
    const vencimento = new Date(item.validade);
    const hoje = new Date();
    const diffDias = Math.ceil((vencimento.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24));
    return diffDias < 180;
  }).length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "adequado":
        return "text-accent bg-accent/10";
      case "baixo":
        return "text-primary bg-primary/10";
      case "critico":
        return "text-destructive bg-destructive/10";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "adequado":
        return "Adequado";
      case "baixo":
        return "Estoque Baixo";
      case "critico":
        return "Crítico";
      default:
        return "Desconhecido";
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 bg-muted/30">
        <div className="container">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Controle de Estoque</h1>
            <p className="text-muted-foreground">
              Gerencie o estoque de EPIs e acompanhe as estatísticas
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total de EPIs</CardTitle>
                <Package className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalItems}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Unidades em estoque
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Estoque Baixo</CardTitle>
                <AlertTriangle className="w-4 h-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{itemsAbaixoMinimo}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Itens abaixo do mínimo
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Próximos do Vencimento</CardTitle>
                <TrendingUp className="w-4 h-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{itemsProximosVencimento}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Vencem em 6 meses
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Search Bar */}
          <Card className="shadow-card mb-6">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por tipo de equipamento ou destinatário..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button>Buscar</Button>
              </div>
            </CardContent>
          </Card>

          {/* Stock Items */}
          <div className="grid gap-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="shadow-card hover:shadow-elevated transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{item.tipo}</CardTitle>
                      <CardDescription>
                        <span className="font-medium">Destinatário:</span> {item.destinatario}
                      </CardDescription>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                      {getStatusText(item.status)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm">Quantidade</Label>
                      <p className="text-lg font-semibold">{item.quantidade} unidades</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm">Validade CA</Label>
                      <p className="text-lg font-semibold">
                        {new Date(item.validade).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                    <div className="flex items-end justify-end md:justify-start">
                      <Button variant="outline" size="sm">
                        Ver Detalhes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <Card className="shadow-card">
              <CardContent className="py-12 text-center">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhum item encontrado com os critérios de busca.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Stock;

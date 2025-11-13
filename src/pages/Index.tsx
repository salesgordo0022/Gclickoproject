import { BarChart3, CheckCircle2, Clock, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  const stats = [
    {
      title: "Total de Tarefas",
      value: "24",
      icon: BarChart3,
      description: "Tarefas ativas",
    },
    {
      title: "Concluídas",
      value: "12",
      icon: CheckCircle2,
      description: "Neste mês",
    },
    {
      title: "Em Progresso",
      value: "8",
      icon: Clock,
      description: "Tarefas em andamento",
    },
    {
      title: "Membros da Equipe",
      value: "5",
      icon: Users,
      description: "Colaboradores ativos",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Bem-vindo ao sistema de gerenciamento de tarefas
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Visão Geral</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Acompanhe o progresso das suas tarefas e da equipe em tempo real. 
            Acesse a aba "Atividades" para gerenciar todas as tarefas do projeto.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;

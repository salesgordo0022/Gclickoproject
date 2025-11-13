import { Users, Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  avatar: string;
  status: "Ativo" | "Férias" | "Ausente";
}

const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Anna Chan",
    role: "Gerente de Projetos",
    department: "TI",
    email: "anna.chan@taskflow.com",
    phone: "+55 11 98765-4321",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anna",
    status: "Ativo",
  },
  {
    id: "2",
    name: "Matheus Sales",
    role: "Administrador",
    department: "TI",
    email: "matheus.sales@taskflow.com",
    phone: "+55 11 98765-4322",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Matheus",
    status: "Ativo",
  },
  {
    id: "3",
    name: "Lucas Silva",
    role: "Desenvolvedor",
    department: "TI",
    email: "lucas.silva@taskflow.com",
    phone: "+55 11 98765-4323",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas",
    status: "Ativo",
  },
  {
    id: "4",
    name: "Marina Costa",
    role: "Designer",
    department: "Design",
    email: "marina.costa@taskflow.com",
    phone: "+55 11 98765-4324",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marina",
    status: "Férias",
  },
  {
    id: "5",
    name: "Pedro Santos",
    role: "Analista",
    department: "Operações",
    email: "pedro.santos@taskflow.com",
    phone: "+55 11 98765-4325",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    status: "Ativo",
  },
];

const getStatusColor = (status: TeamMember["status"]) => {
  switch (status) {
    case "Ativo":
      return "bg-status-completed";
    case "Férias":
      return "bg-status-in-progress";
    case "Ausente":
      return "bg-status-not-started";
    default:
      return "bg-muted";
  }
};

const Team = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Equipe</h1>
        <p className="text-muted-foreground">
          Gerencie os membros da sua equipe e suas informações
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card 
            key={member.id} 
            className="hover:shadow-lg transition-all hover-scale cursor-pointer animate-fade-in"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{member.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <Badge className={`${getStatusColor(member.status)} text-white`}>
                  {member.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{member.department}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground truncate">{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">{member.phone}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Estatísticas da Equipe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Total de Membros</p>
              <p className="text-2xl font-bold">{teamMembers.length}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Membros Ativos</p>
              <p className="text-2xl font-bold text-status-completed">
                {teamMembers.filter((m) => m.status === "Ativo").length}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Em Férias</p>
              <p className="text-2xl font-bold text-status-in-progress">
                {teamMembers.filter((m) => m.status === "Férias").length}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Team;

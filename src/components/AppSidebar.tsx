import { useState } from "react";
import { 
  LayoutDashboard, 
  ListTodo, 
  Users, 
  HelpCircle, 
  Search,
  ChevronDown,
  LogOut,
  Briefcase,
  Star,
  Building2,
  GitBranch,
  Workflow,
  Play
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";

const menuItems = [
  { title: "Painel de Controle", url: "/", icon: LayoutDashboard },
  { title: "Atividades", url: "/activities", icon: ListTodo },
  { title: "Processos", url: "/processes", icon: Briefcase },
  { title: "Fluxos", url: "/workflows", icon: GitBranch },
  { title: "Gerar Tarefa", url: "/generate-activity", icon: Star },
  { title: "Gerar Processo", url: "/generate-process", icon: Briefcase },
  { title: "Gerar Fluxo", url: "/generate-workflow", icon: Workflow },
  { title: "Controle de Processos", url: "/process-control", icon: Play },
  { title: "Equipe", url: "/team", icon: Users },
];


export function AppSidebar() {
  const { open } = useSidebar();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Erro ao sair");
      return;
    }
    toast.success("Logout realizado com sucesso!");
    navigate("/auth");
  };

  return (
    <Sidebar className="border-r border-sidebar-border animate-slide-in-right">
      <SidebarHeader className="p-6 space-y-6">
        {/* Logo */}
        <div className="flex items-center justify-center min-h-[40px]">
          <div className="text-2xl font-bold text-primary cursor-pointer hover-scale">
            TaskFlow
          </div>
        </div>

        {/* User Info */}
        {open && (
          <div className="flex flex-col items-center gap-2 animate-fade-in">
            <Avatar className="h-16 w-16 cursor-pointer hover-scale">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Anna" />
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>
            <div className="text-center">
              <button className="font-bold text-sidebar-foreground inline-flex items-center gap-1 hover:text-primary transition-colors">
                Matheus Sales
                <ChevronDown className="h-4 w-4" />
              </button>
              <p className="text-sm text-sidebar-foreground/70">administrador</p>
            </div>
          </div>
        )}

        {/* Search Field */}
        {open && (
          <div className="relative animate-fade-in">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-sidebar-foreground/50" />
            <Input
              type="text"
              placeholder="Pesquisar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-sidebar-accent border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/50"
            />
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Menu Items */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-sidebar-accent"
                      activeClassName="bg-primary text-primary-foreground hover:bg-primary hover-scale"
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {open && <span className="text-[15px]">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {open && (
          <>
          </>
        )}
      </SidebarContent>

      {/* Footer with colored buttons */}
      <SidebarFooter className="p-4 space-y-2 mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all bg-primary text-primary-foreground hover:bg-primary/90 hover-scale w-full">
          <Play className="h-5 w-5 flex-shrink-0" />
          {open && <span className="text-[15px]">Primeiros Passos</span>}
        </button>
        
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all bg-[hsl(194,100%,8%)] text-white hover:bg-[hsl(194,100%,12%)] hover-scale w-full">
          <HelpCircle className="h-5 w-5 flex-shrink-0" />
          {open && <span className="text-[15px]">Ajuda</span>}
        </button>
        
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-sidebar-accent hover-scale w-full text-sidebar-foreground">
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {open && <span className="text-[15px]">Sair</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}

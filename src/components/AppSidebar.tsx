import { useState } from "react";
import { 
  LayoutDashboard, 
  ListTodo, 
  Users, 
  Settings, 
  HelpCircle, 
  Search,
  ChevronDown,
  UserPlus,
  Cog,
  Play,
  LogOut,
  Briefcase,
  Calendar,
  Building2,
  Star
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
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
  { title: "Atividades", url: "/tasks", icon: ListTodo },
  { title: "Controle de Processos", url: "/process-control", icon: Briefcase },
  { title: "Gerar Tarefas", url: "/task-generator", icon: Star },
  { title: "Equipe", url: "/team", icon: Users },
];

const cadastrosItems = [
  "Cargos",
  "Categoria de Tempo",
  "Clientes",
  "Departamentos",
  "Feriados",
  "Sites Favoritos",
  "Usuários"
];

const configuracoesItems = [
  "API",
  "Permissões",
  "Integrações",
  "Notificações"
];

export function AppSidebar() {
  const { open } = useSidebar();
  const [searchQuery, setSearchQuery] = useState("");
  const [cadastrosOpen, setCadastrosOpen] = useState(true);
  const [configOpen, setConfigOpen] = useState(false);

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
            <Separator className="my-4 bg-sidebar-border" />

            {/* Cadastros Submenu */}
            <SidebarGroup>
              <Collapsible open={cadastrosOpen} onOpenChange={setCadastrosOpen}>
                <CollapsibleTrigger className="flex items-center gap-2 px-4 py-2 w-full hover:bg-sidebar-accent rounded-lg transition-colors">
                  <UserPlus className="h-4 w-4" />
                  <span className="font-bold text-[15px]">Cadastros</span>
                  <ChevronDown className={`h-4 w-4 ml-auto transition-transform ${cadastrosOpen ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-[28px] pt-2 space-y-1 animate-accordion-down">
                  {cadastrosItems.map((item) => (
                    <button
                      key={item}
                      className="block w-full text-left px-4 py-1.5 text-[15px] text-sidebar-foreground/80 hover:text-primary hover:bg-sidebar-accent rounded transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>

            {/* Configurações Submenu */}
            <SidebarGroup>
              <Collapsible open={configOpen} onOpenChange={setConfigOpen}>
                <CollapsibleTrigger className="flex items-center gap-2 px-4 py-2 w-full hover:bg-sidebar-accent rounded-lg transition-colors">
                  <Cog className="h-4 w-4" />
                  <span className="font-bold text-[15px]">Configurações</span>
                  <ChevronDown className={`h-4 w-4 ml-auto transition-transform ${configOpen ? 'rotate-180' : ''}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-[30px] pt-2 space-y-1 animate-accordion-down">
                  {configuracoesItems.map((item) => (
                    <button
                      key={item}
                      className="block w-full text-left px-4 py-1.5 text-[15px] text-sidebar-foreground/80 hover:text-primary hover:bg-sidebar-accent rounded transition-colors"
                    >
                      {item}
                    </button>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            </SidebarGroup>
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

        <Separator className="my-2 bg-sidebar-border" />
        
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-sidebar-accent hover-scale w-full text-sidebar-foreground">
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {open && <span className="text-[15px]">Sair</span>}
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}

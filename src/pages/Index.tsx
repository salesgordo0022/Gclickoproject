import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ActionButtons } from "@/components/ActionButtons";
import { DepartmentTasksPanel } from "@/components/DepartmentTasksPanel";

const Index = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Digite aqui para começar a pesquisa..."
            className="pl-9"
          />
        </div>
        
        <ActionButtons />
      </div>

      {/* Department Tasks Panel */}
      <DepartmentTasksPanel />

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground">
        Omie © 2025
      </div>
    </div>
  );
};

export default Index;

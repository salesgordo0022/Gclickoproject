import { Button } from "@/components/ui/button";
import { Plus, Calendar, FileText, LayoutGrid } from "lucide-react";

export function ActionButtons() {
  return (
    <div className="flex flex-wrap gap-3 animate-fade-in">
      <Button className="bg-green-600 hover:bg-green-700 text-white">
        <Plus className="h-4 w-4 mr-2" />
        Criar Tarefas
      </Button>
      
      <Button variant="outline" size="icon" className="bg-blue-500 hover:bg-blue-600 text-white border-blue-500">
        <Calendar className="h-4 w-4" />
      </Button>
      
      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
        <FileText className="h-4 w-4 mr-2" />
        Relatório do dia
      </Button>
      
      <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
        <LayoutGrid className="h-4 w-4 mr-2" />
        Quadro Kanban
      </Button>
    </div>
  );
}

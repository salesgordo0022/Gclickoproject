import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2, ChevronDown, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

interface Department {
  id: string;
  name: string;
}

interface SubActivity {
  id: string;
  title: string;
  description: string | null;
  order_index: number;
}

interface Activity {
  id: string;
  title: string;
  description: string | null;
  department_id: string;
  order_index: number;
  cancellation_type: string | null;
  requires_justification: boolean;
  departments: { name: string };
  sub_activities: SubActivity[];
}

const Activities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [expandedActivity, setExpandedActivity] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [cancellationType, setCancellationType] = useState("");
  const [requiresJustification, setRequiresJustification] = useState(false);

  useEffect(() => {
    fetchDepartments();
    fetchActivities();
  }, []);

  const fetchDepartments = async () => {
    const { data } = await supabase.from("departments").select("*").order("name");
    setDepartments(data || []);
  };

  const fetchActivities = async () => {
    const { data, error } = await supabase
      .from("activities")
      .select(`
        *,
        departments:department_id (name),
        sub_activities (*)
      `)
      .order("order_index");

    if (error) {
      toast.error("Erro ao carregar atividades");
      return;
    }

    setActivities(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const activityData = {
      title,
      description,
      department_id: departmentId,
      cancellation_type: cancellationType || null,
      requires_justification: requiresJustification,
    };

    if (editing) {
      const { error } = await supabase
        .from("activities")
        .update(activityData)
        .eq("id", editing.id);

      if (error) {
        toast.error("Erro ao atualizar atividade");
        return;
      }

      toast.success("Atividade atualizada!");
    } else {
      const { error } = await supabase.from("activities").insert(activityData);

      if (error) {
        toast.error("Erro ao criar atividade");
        return;
      }

      toast.success("Atividade criada!");
    }

    setOpen(false);
    resetForm();
    fetchActivities();
  };

  const handleEdit = (activity: Activity) => {
    setEditing(activity);
    setTitle(activity.title);
    setDescription(activity.description || "");
    setDepartmentId(activity.department_id);
    setCancellationType(activity.cancellation_type || "");
    setRequiresJustification(activity.requires_justification);
    setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta atividade?")) return;

    const { error } = await supabase.from("activities").delete().eq("id", id);

    if (error) {
      toast.error("Erro ao excluir atividade");
      return;
    }

    toast.success("Atividade excluída!");
    fetchActivities();
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDepartmentId("");
    setCancellationType("");
    setRequiresJustification(false);
    setEditing(null);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Atividades</h1>
          <p className="text-muted-foreground">Gerencie as atividades e subatividades</p>
        </div>
        
        <Dialog open={open} onOpenChange={(isOpen) => {
          setOpen(isOpen);
          if (!isOpen) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-primary">
              <Plus className="h-4 w-4 mr-2" />
              Nova Atividade
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editing ? "Editar Atividade" : "Nova Atividade"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Departamento *</Label>
                <Select value={departmentId} onValueChange={setDepartmentId} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cancellation">Tipo de Cancelamento</Label>
                <Select value={cancellationType} onValueChange={setCancellationType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="com_justificativa">Com justificativa</SelectItem>
                    <SelectItem value="sem_justificativa">Sem justificativa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="requires_justification"
                  checked={requiresJustification}
                  onCheckedChange={(checked) => setRequiresJustification(checked as boolean)}
                />
                <Label htmlFor="requires_justification">Requer justificativa</Label>
              </div>

              <Button type="submit" className="w-full">
                {editing ? "Atualizar" : "Criar"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Atividades</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Título</TableHead>
                <TableHead>Departamento</TableHead>
                <TableHead>Cancelamento</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activities.map((activity) => (
                <>
                  <TableRow key={activity.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell onClick={() => setExpandedActivity(expandedActivity === activity.id ? null : activity.id)}>
                      {activity.sub_activities?.length > 0 && (
                        expandedActivity === activity.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
                      )}
                    </TableCell>
                    <TableCell className="font-medium">{activity.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{activity.departments.name}</Badge>
                    </TableCell>
                    <TableCell>
                      {activity.cancellation_type ? (
                        <Badge>{activity.cancellation_type}</Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(activity)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(activity.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                  {expandedActivity === activity.id && activity.sub_activities?.length > 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="bg-muted/20">
                        <div className="pl-8 space-y-2">
                          <p className="font-semibold text-sm">Subatividades:</p>
                          {activity.sub_activities.map((sub) => (
                            <div key={sub.id} className="text-sm pl-4 border-l-2 border-primary">
                              <p className="font-medium">{sub.title}</p>
                              {sub.description && (
                                <p className="text-muted-foreground">{sub.description}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Activities;

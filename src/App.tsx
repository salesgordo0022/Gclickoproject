import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Index from "./pages/Index";
import Tasks from "./pages/Tasks";
import ProcessControl from "./pages/ProcessControl";
import TaskGenerator from "./pages/TaskGenerator";
import GenerateActivity from "./pages/GenerateActivity";
import GenerateProcess from "./pages/GenerateProcess";
import GenerateWorkflow from "./pages/GenerateWorkflow";
import Team from "./pages/Team";
import Auth from "./pages/Auth";
import Departments from "./pages/Departments";
import Users from "./pages/Users";
import Activities from "./pages/Activities";
import Processes from "./pages/Processes";
import Workflows from "./pages/Workflows";
import NotFound from "./pages/NotFound";
import ErrorBoundary from "@/components/ErrorBoundary";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  if (!session) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ErrorBoundary>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <SidebarProvider>
                  <div className="min-h-screen flex w-full">
                    <AppSidebar />
                    <main className="flex-1 overflow-auto">
                      <div className="border-b border-border bg-background sticky top-0 z-10">
                        <div className="flex items-center h-14 px-4">
                          <SidebarTrigger />
                        </div>
                      </div>
                      <Routes>
                        <Route path="/" element={<Index />} />
                        <Route path="/tasks" element={<Tasks />} />
                        <Route path="/process-control" element={<ProcessControl />} />
                        <Route path="/task-generator" element={<TaskGenerator />} />
                        <Route path="/generate-activity" element={<GenerateActivity />} />
                        <Route path="/generate-process" element={<GenerateProcess />} />
                        <Route path="/generate-workflow" element={<GenerateWorkflow />} />
                        <Route path="/team" element={<Team />} />
                        <Route path="/departments" element={<Departments />} />
                        <Route path="/users" element={<Users />} />
                        <Route path="/activities" element={<Activities />} />
                        <Route path="/processes" element={<Processes />} />
                        <Route path="/workflows" element={<Workflows />} />
                        <Route path="*" element={<NotFound />} />
                      </Routes>
                    </main>
                  </div>
                </SidebarProvider>
              </ProtectedRoute>
            }
          />
          </Routes>
        </BrowserRouter>
      </ErrorBoundary>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

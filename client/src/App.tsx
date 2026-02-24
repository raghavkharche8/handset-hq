import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useStore } from "@/store/mock-store";

// Layout
import { AppLayout } from "@/components/layout/AppLayout";

// Pages
import { Login } from "@/pages/Login";
import { Dashboard } from "@/pages/Dashboard";
import { Inventory } from "@/pages/Inventory";
import { DeviceDetail } from "@/pages/DeviceDetail";
import { Intake } from "@/pages/Intake";
import { Analytics } from "@/pages/Analytics";
import { Sales } from "@/pages/Sales";
import { Repairs } from "@/pages/Repairs";
import { Employees } from "@/pages/Employees";
import { Settings } from "@/pages/Settings";
import { PlaceholderPage } from "@/pages/PlaceholderPage";

function ProtectedRoute({ component: Component, allowedRole }: { component: any, allowedRole?: 'owner' | 'employee' }) {
  const { currentUser } = useStore();
  
  if (!currentUser) return <Redirect to="/login" />;
  if (allowedRole && currentUser.role !== allowedRole && currentUser.role !== 'owner') { // Owner can see everything essentially
    return <Redirect to={`/${currentUser.role}/dashboard`} />;
  }

  return <Component />;
}

function Router() {
  const { currentUser } = useStore();

  return (
    <Switch>
      <Route path="/" component={() => <Redirect to={currentUser ? `/${currentUser.role}/dashboard` : "/login"} />} />
      <Route path="/login" component={Login} />

      {/* Owner Routes */}
      <Route path="/owner/dashboard" component={() => <ProtectedRoute component={Dashboard} allowedRole="owner" />} />
      <Route path="/owner/inventory" component={() => <ProtectedRoute component={Inventory} allowedRole="owner" />} />
      <Route path="/owner/inventory/:id" component={() => <ProtectedRoute component={DeviceDetail} allowedRole="owner" />} />
      <Route path="/owner/intake" component={() => <ProtectedRoute component={Intake} allowedRole="owner" />} />
      <Route path="/owner/analytics" component={() => <ProtectedRoute component={Analytics} allowedRole="owner" />} />
      <Route path="/owner/sales" component={() => <ProtectedRoute component={Sales} allowedRole="owner" />} />
      <Route path="/owner/repairs" component={() => <ProtectedRoute component={Repairs} allowedRole="owner" />} />
      <Route path="/owner/employees" component={() => <ProtectedRoute component={Employees} allowedRole="owner" />} />
      <Route path="/owner/settings" component={() => <ProtectedRoute component={Settings} allowedRole="owner" />} />

      {/* Employee Routes */}
      <Route path="/employee/dashboard" component={() => <ProtectedRoute component={Dashboard} allowedRole="employee" />} />
      <Route path="/employee/inventory" component={() => <ProtectedRoute component={Inventory} allowedRole="employee" />} />
      <Route path="/employee/inventory/:id" component={() => <ProtectedRoute component={DeviceDetail} allowedRole="employee" />} />
      <Route path="/employee/intake" component={() => <ProtectedRoute component={Intake} allowedRole="employee" />} />
      <Route path="/employee/sales" component={() => <ProtectedRoute component={Sales} allowedRole="employee" />} />
      <Route path="/employee/repairs" component={() => <ProtectedRoute component={Repairs} allowedRole="employee" />} />

      {/* Fallback to 404 handled minimally */}
      <Route component={() => (
        <div className="flex flex-col items-center justify-center h-screen bg-[#0A0A0A] text-white">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-[#6B7280] mb-8">Page not found</p>
          <button onClick={() => window.history.back()} className="px-4 py-2 bg-[#141414] border border-[#262626] rounded-md hover:bg-[#262626]">Go Back</button>
        </div>
      )} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppLayout>
          <Router />
        </AppLayout>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

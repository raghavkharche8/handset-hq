import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useStore } from "@/store/mock-store";
import { 
  LayoutDashboard, 
  Smartphone, 
  Banknote, 
  Wrench, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Store
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const { currentUser, logout } = useStore();

  if (!currentUser) return <>{children}</>;

  const isOwner = currentUser.role === 'owner';
  const basePath = isOwner ? '/owner' : '/employee';

  const navItems = [
    { title: "Dashboard", href: `${basePath}/dashboard`, icon: LayoutDashboard },
    { title: "Inventory", href: `${basePath}/inventory`, icon: Smartphone },
    { title: "Sales", href: `${basePath}/sales`, icon: Banknote },
    { title: "Repairs", href: `${basePath}/repairs`, icon: Wrench },
  ];

  if (isOwner) {
    navItems.push(
      { title: "Analytics", href: `${basePath}/analytics`, icon: BarChart3 },
      { title: "Employees", href: `${basePath}/employees`, icon: Users },
      { title: "Settings", href: `${basePath}/settings`, icon: Settings }
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#0A0A0A] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#262626] bg-[#0A0A0A] flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-[#262626]">
          <Store className="w-6 h-6 text-blue-600 mr-3" />
          <span className="font-semibold text-lg tracking-tight">HandsetHQ</span>
        </div>
        
        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 mb-2 text-xs font-medium text-[#6B7280] uppercase tracking-wider">
            Menu
          </div>
          {navItems.map((item) => {
            const isActive = location.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={`flex items-center px-3 py-2.5 rounded-md transition-colors ${isActive ? 'bg-[#141414] text-white border border-[#262626]' : 'text-[#6B7280] hover:text-white hover:bg-[#141414]'}`}>
                <item.icon className="w-5 h-5 mr-3" />
                <span className="font-medium text-sm">{item.title}</span>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-[#262626]">
          <div className="flex items-center px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-[#141414] border border-[#262626] flex items-center justify-center text-sm font-semibold mr-3">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium leading-none">{currentUser.name}</span>
              <span className="text-xs text-[#6B7280] mt-1 capitalize">{currentUser.role}</span>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-[#6B7280] hover:text-white hover:bg-[#141414]"
            onClick={() => {
              logout();
            }}
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#141414]/40 via-[#0A0A0A] to-[#0A0A0A] pointer-events-none" />
        <div className="flex-1 overflow-y-auto p-6 md:p-8 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}

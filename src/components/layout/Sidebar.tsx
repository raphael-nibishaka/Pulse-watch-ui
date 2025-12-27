
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Monitor,
  FileText,
  Settings,
  Shield,
  Bell,
  HelpCircle,
  CreditCard,
  LogOut,
  ChevronRight,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { QuickAddForm } from "@/components/monitors/QuickAddForm";

const menuItems = [
  { group: "Main", items: [
    { path: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { path: "/monitors", label: "My Monitors", icon: Monitor },
    { path: "/logs", label: "Analysis Logs", icon: FileText },
  ]},
  { group: "Configure", items: [
    { path: "/alerts", label: "Alert Rules", icon: Bell },
    { path: "/security", label: "Security", icon: Shield },
    { path: "/settings", label: "Settings", icon: Settings },
  ]},
  { group: "Enterprise", items: [
    { path: "/checkout", label: "Billing", icon: CreditCard },
    { path: "/support", label: "Help Center", icon: HelpCircle },
  ]}
];

/**
 * Sidebar Component
 *
 * The primary navigation and control hub for the application.
 * Contains global branding, rapid deployment tools, and navigation menu groups.
 *
 * @returns {JSX.Element} The vertical navigation sidebar
 */
export function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuth();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 border-r bg-card/50 backdrop-blur-xl hidden md:flex flex-col z-40 transition-all duration-300">
      <div className="p-6 border-b">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden p-1.5 shadow-lg shadow-primary/20 bg-primary/10 group-hover:scale-110 transition-transform">
            <img src="/logo.png" alt="PulseWatch Logo" className="h-full w-full object-contain" />
          </div>
          <span className="text-xl font-black italic tracking-tighter uppercase">PulseWatch</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        {/* Quick Add Integration */}
        <div className="px-2">
           <h4 className="px-2 mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
             Quick Deployment
           </h4>
           <QuickAddForm variant="compact" />
        </div>

        {menuItems.map((group, idx) => (
          <div key={idx} className="space-y-2">
            <h4 className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
              {group.group}
            </h4>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 group relative",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
                    <span className="flex-1">{item.label}</span>
                    {isActive && <ChevronRight className="h-4 w-4 opacity-50" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t bg-muted/20">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-card border shadow-sm mb-4">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black truncate italic">{user?.name}</p>
            <p className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-tighter">Enterprise User</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 rounded-xl hover:bg-rose-500/10 hover:text-rose-500 transition-colors font-bold"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  );
}

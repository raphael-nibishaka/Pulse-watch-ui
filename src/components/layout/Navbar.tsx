
import { Link, useLocation } from "react-router-dom";
import { Activity, LayoutDashboard, Monitor, FileText, Menu, LogOut, LogIn, UserPlus } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/monitors", label: "Monitors", icon: Monitor },
  { path: "/logs", label: "Logs", icon: FileText },
];

export function Navbar() {
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();

  // Auth pages don't usually show the navbar, but we'll show a simplified one or just follow the App.tsx routing
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

  if (isAuthPage) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg overflow-hidden p-1 shadow-lg shadow-primary/20">
              <img src="/logo.png" alt="PulseWatch Logo" className="h-full w-full object-contain" />
            </div>
            <span className="text-xl font-bold italic tracking-tight hidden sm:inline-block">PulseWatch</span>
          </Link>
        </div>

        {/* Navigation is now in the Sidebar for authenticated users */}

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <div className="hidden lg:flex flex-col items-end">
                <span className="text-xs font-medium text-muted-foreground">Logged in as</span>
                <span className="text-sm font-bold">{user?.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={logout} className="gap-2 text-muted-foreground hover:text-destructive">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Link>
              </Button>
              <Button size="sm" asChild className="hidden sm:flex rounded-full px-5">
                <Link to="/register" className="gap-2">
                  <UserPlus className="h-4 w-4" />
                  Join Now
                </Link>
              </Button>
            </div>
          )}

          {/* Mobile Navigation */}
          {isAuthenticated && (
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col h-full py-6">
                  <div className="px-4 mb-8">
                    <span className="text-xs font-medium text-muted-foreground block mb-1">Account</span>
                    <span className="text-sm font-bold block">{user?.name}</span>
                    <span className="text-xs text-muted-foreground block truncate">{user?.email}</span>
                  </div>
                  <nav className="flex flex-col gap-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-accent"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>
                  <div className="mt-auto px-4">
                    <Button variant="outline" className="w-full justify-start gap-3 mt-4 text-destructive border-destructive/20 hover:bg-destructive/10" onClick={logout}>
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}

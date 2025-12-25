
import { useMemo, useState } from "react";
import { Server, CheckCircle, XCircle, Zap, RefreshCw, Activity, ArrowUpRight, TrendingUp, Download, Plus, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/StatCard";
import { StatusGrid } from "@/components/dashboard/StatusGrid";
import { Loader } from "@/components/common/Loader";
import { ErrorState } from "@/components/common/ErrorState";
import { EmptyState } from "@/components/common/EmptyState";
import { useMonitors, useCreateMonitor } from "@/hooks/useMonitors";
import type { DashboardStats } from "@/types";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function Dashboard() {
  const { data: monitors, isLoading, error, refetch, isFetching } = useMonitors();
  const createMonitor = useCreateMonitor();
  const [quickUrl, setQuickUrl] = useState("");

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickUrl) return;

    try {
      await createMonitor.mutateAsync({
        name: new URL(quickUrl).hostname || "New Service",
        url: quickUrl
      });
      setQuickUrl("");
      toast.success("Monitor initialized successfully!");
    } catch (err) {
      toast.error("Invalid URL format. Please include http:// or https://");
    }
  };

  const stats: DashboardStats = useMemo(() => {
    if (!monitors || monitors.length === 0) {
      return {
        totalServices: 0,
        servicesUp: 0,
        servicesDown: 0,
        avgResponseTime: 0,
      };
    }

    const servicesUp = monitors.filter((m) => m.status === "UP").length;
    const servicesDown = monitors.filter((m) => m.status === "DOWN").length;
    const avgResponseTime = Math.round(
      monitors.reduce((sum, m) => sum + m.responseTime, 0) / monitors.length
    );

    return {
      totalServices: monitors.length,
      servicesUp,
      servicesDown,
      avgResponseTime,
    };
  }, [monitors]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader text="Loading enterprise assets..." />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        message="Failed to load infrastructure data. Connection timed out."
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Dynamic Header & Quick Add */}
      <div className="flex flex-col xl:flex-row gap-8 items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-primary mb-2">
            <div className="h-5 w-5 rounded-md bg-primary/20 flex items-center justify-center">
                <Activity className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.2em]">Global Intelligence Node</span>
          </div>
          <h1 className="text-5xl font-black tracking-tight italic uppercase leading-none">Command Center</h1>
          <p className="text-muted-foreground mt-3 text-lg font-medium italic">
            Monitoring <span className="text-foreground font-bold">{stats.totalServices}</span> critical endpoints. System health: <span className="text-emerald-500 font-black">STABLE</span>
          </p>
        </div>

        {/* Quick URL Injection Form */}
        <Card className="w-full xl:w-[450px] border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
          <CardContent className="p-6 relative z-10">
            <div className="flex items-center gap-2 mb-4">
               <Plus className="h-5 w-5 font-black" />
               <span className="text-sm font-black uppercase tracking-widest italic">Rapid Deployment</span>
            </div>
            <form onSubmit={handleQuickAdd} className="flex gap-2">
               <div className="relative flex-1">
                  <Globe className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                  <Input
                    placeholder="https://your-api.com/health"
                    className="bg-white/10 border-white/20 placeholder:text-white/40 h-10 pl-9 rounded-xl focus-visible:ring-offset-0 focus-visible:ring-white/30 text-white font-medium"
                    value={quickUrl}
                    onChange={(e) => setQuickUrl(e.target.value)}
                  />
               </div>
               <Button type="submit" variant="secondary" className="font-black italic uppercase rounded-xl h-10 px-4">
                  Deploy
               </Button>
            </form>
            <p className="text-[10px] mt-3 opacity-60 font-medium italic">Enter any endpoint to start real-time surveillance immediately.</p>
          </CardContent>
        </Card>
      </div>

      {/* Top Level Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Services"
          value={stats.totalServices}
          icon={Server}
          description="In active surveillance"
        />
        <StatCard
          title="Operational"
          value={stats.servicesUp}
          icon={CheckCircle}
          variant="success"
          description="Heartbeat detected"
        />
        <StatCard
          title="Incidents"
          value={stats.servicesDown}
          icon={XCircle}
          variant="danger"
          description="Requires intervention"
        />
        <StatCard
          title="Avg Latency"
          value={`${stats.avgResponseTime}ms`}
          icon={Zap}
          description="Global baseline"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Latency History Chart (Visual Mockup) */}
        <Card className="lg:col-span-2 border-none shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden group">
            <CardHeader className="border-b bg-muted/20">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Latency Distribution (24h)
                    </CardTitle>
                    <div className="flex gap-1">
                        <div className="h-2 w-2 rounded-full bg-emerald-500" />
                        <div className="h-2 w-2 rounded-full bg-emerald-500/20" />
                        <div className="h-2 w-2 rounded-full bg-emerald-500/10" />
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8">
                <div className="h-48 flex items-end gap-2 px-2">
                    {[12, 18, 45, 30, 22, 10, 5, 8, 15, 20, 25, 40, 55, 35, 28, 20, 15, 12, 18, 22, 30, 45, 50, 42, 35, 25, 18, 12].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-primary/20 rounded-t-sm relative group/bar hover:bg-primary transition-all cursor-crosshair"
                            style={{ height: `${h * 1.5}%` }}
                        >
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-[10px] font-bold rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap z-20">
                                {h * 5}ms @ {i}:00
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2">
                    <span>00:00</span>
                    <span>06:00</span>
                    <span>12:00</span>
                    <span>18:00</span>
                    <span>23:59</span>
                </div>
            </CardContent>
        </Card>

        {/* Global Uptime Status */}
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden">
            <CardHeader className="border-b bg-muted/20">
                <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                    <ArrowUpRight className="h-4 w-4 text-primary" />
                    Region Health
                </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                {[
                    { region: "US-EAST-1", uptime: "99.98%", status: "UP" },
                    { region: "EU-WEST-2", uptime: "100.00%", status: "UP" },
                    { region: "AP-SOUTH-1", uptime: "98.45%", status: "DOWN" },
                    { region: "AF-SOUTH-1", uptime: "99.92%", status: "UP" },
                ].map((r, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "h-2 w-2 rounded-full animate-pulse",
                                r.status === "UP" ? "bg-emerald-500" : "bg-rose-500"
                            )} />
                            <span className="text-xs font-black italic">{r.region}</span>
                        </div>
                        <span className="text-xs font-bold font-mono">{r.uptime}</span>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>

      {/* Services Grid */}
      <div className="relative pt-4">
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <h2 className="text-2xl font-black italic uppercase tracking-tighter">Endpoint Inventory</h2>
            </div>
            <div className="flex gap-2">
               <Button
                  variant="outline"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="gap-2 h-9 rounded-xl border-primary/20 font-bold text-xs uppercase"
                >
                  <RefreshCw className={cn("h-3 w-3", isFetching && "animate-spin")} />
                  Refresh Feed
                </Button>
            </div>
        </div>

        {monitors && monitors.length > 0 ? (
          <StatusGrid monitors={monitors} />
        ) : (
          <EmptyState
            title="Secure Infrastructure Empty"
            description="Initiate your first monitor to begin 24/7 global surveillance."
          />
        )}
      </div>
    </div>
  );
}

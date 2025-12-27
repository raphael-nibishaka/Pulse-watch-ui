
import { useState } from "react";
import { Plus, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCreateMonitor } from "@/hooks/useMonitors";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QuickAddFormProps {
  variant?: "compact" | "full";
  className?: string;
}

/**
 * QuickAddForm Component
 *
 * A specialized form for rapid monitor instantiation.
 * Supports both compact (sidebar) and full (dashboard) display modes.
 * Includes built-in URL validation and real-time deployment status.
 */
export function QuickAddForm({ variant = "full", className }: QuickAddFormProps) {
  const [quickUrl, setQuickUrl] = useState("");
  const createMonitor = useCreateMonitor();

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickUrl) return;

    try {
      // Basic validation for URL
      new URL(quickUrl);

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

  if (variant === "compact") {
    return (
      <form onSubmit={handleQuickAdd} className={cn("space-y-3", className)}>
        <div className="relative">
          <Globe className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground/50" />
          <Input
            placeholder="Watch URL..."
            className="bg-muted/30 border-border/50 placeholder:text-muted-foreground/40 h-10 pl-9 rounded-xl focus-visible:ring-offset-0 transition-all focus:bg-muted/50 text-xs font-medium"
            value={quickUrl}
            onChange={(e) => setQuickUrl(e.target.value)}
          />
        </div>
        <Button
          type="submit"
          disabled={createMonitor.isPending}
          className="w-full font-black italic uppercase rounded-xl h-10 text-[10px] tracking-widest shadow-lg hover:scale-[1.02] transition-all duration-300"
        >
          {createMonitor.isPending ? "Deploying..." : "Deploy Monitor"}
        </Button>
      </form>
    );
  }

  return (
    <Card className={cn("border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden relative group", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
             <Plus className="h-5 w-5 font-black" />
             <span className="text-sm font-black uppercase tracking-widest italic">Rapid Deployment</span>
          </div>
          <div className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">v2.4</div>
        </div>
        <form onSubmit={handleQuickAdd} className="space-y-3">
           <div className="relative">
              <Globe className="absolute left-3 top-3.5 h-4 w-4 text-white/50" />
              <Input
                placeholder="Enter Website URL or API Endpoint..."
                className="bg-white/10 border-white/20 placeholder:text-white/40 h-11 pl-9 rounded-xl focus-visible:ring-offset-0 focus-visible:ring-white/30 text-white font-medium transition-all focus:bg-white/15"
                value={quickUrl}
                onChange={(e) => setQuickUrl(e.target.value)}
              />
           </div>
           <Button
              type="submit"
              variant="secondary"
              disabled={createMonitor.isPending}
              className="w-full font-black italic uppercase rounded-xl h-11 tracking-widest shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all"
           >
              {createMonitor.isPending ? "Deploying..." : "Initialize Surveillance"}
           </Button>
        </form>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10">
          <div className="flex-1">
            <p className="text-[10px] opacity-60 font-medium italic uppercase tracking-tighter">Automatic Load Balancing</p>
            <p className="text-[9px] opacity-40">Global Edge Nodes active across 12 regions</p>
          </div>
          <div className="flex -space-x-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-5 w-5 rounded-full border-2 border-primary bg-primary-foreground/10 backdrop-blur-sm flex items-center justify-center text-[8px] font-bold">
                  {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

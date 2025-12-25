
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2, Globe, Tag, Activity } from "lucide-react";

interface MonitorFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { name: string; url: string }) => void;
  isLoading?: boolean;
  initialData?: { name: string; url: string };
  mode?: "create" | "edit";
}

export function MonitorForm({
  open,
  onOpenChange,
  onSubmit,
  isLoading,
  initialData,
  mode = "create",
}: MonitorFormProps) {
  const [name, setName] = useState(initialData?.name || "");
  const [url, setUrl] = useState(initialData?.url || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, url });
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setName(initialData?.name || "");
      setUrl(initialData?.url || "");
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md border-none shadow-2xl bg-card/95 backdrop-blur-xl rounded-[2rem]">
        <DialogHeader>
          <div className="mx-auto h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <Activity className="h-6 w-6" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center">
            {mode === "create" ? "Add Website Monitor" : "Update Monitor"}
          </DialogTitle>
          <DialogDescription className="text-center italic">
            {mode === "create"
              ? "PulseWatch will check your service every 30 seconds to ensure 100% uptime."
              : "Refine your monitor settings for optimal performance."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-bold flex items-center gap-2">
                <Tag className="h-4 w-4 text-primary" /> Service Alias
              </Label>
              <Input
                id="name"
                placeholder="e.g. Production API, Blog, Store"
                className="h-12 rounded-xl bg-muted/50 border-none focus-visible:ring-primary/30"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url" className="text-sm font-bold flex items-center gap-2">
                <Globe className="h-4 w-4 text-primary" /> Target URL
              </Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com/api/v1/health"
                className="h-12 rounded-xl bg-muted/50 border-none focus-visible:ring-primary/30 font-mono text-sm"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
              <p className="text-[10px] text-muted-foreground pl-1">
                Enter the full URL including http:// or https://
              </p>
            </div>
          </div>
          <DialogFooter className="sm:justify-center gap-2 pb-2">
            <Button
              type="button"
              variant="ghost"
              className="h-11 rounded-xl px-6 font-semibold"
              onClick={() => handleOpenChange(false)}
            >
              Back
            </Button>
            <Button type="submit" className="h-11 rounded-xl px-8 font-bold shadow-lg shadow-primary/20" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {mode === "create" ? "Create Monitor" : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

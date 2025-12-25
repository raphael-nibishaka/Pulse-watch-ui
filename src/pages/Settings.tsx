
import { Settings as SettingsIcon, User, Globe, Shield, CreditCard, Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function Settings() {
    return (
        <div className="space-y-8 animate-fade-in pb-12">
            <div>
                <h1 className="text-4xl font-black italic uppercase tracking-tighter">System Settings</h1>
                <p className="text-muted-foreground font-medium italic mt-2">Manage your PulseWatch profile and monitoring preferences.</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                <nav className="space-y-1">
                    {[
                        { icon: User, label: "Profile", active: true },
                        { icon: Globe, label: "Organization" },
                        { icon: Shield, label: "Security" },
                        { icon: Bell, label: "Notifications" },
                        { icon: CreditCard, label: "Billing & Plans" },
                    ].map((item, i) => (
                        <button key={i} className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-black italic uppercase tracking-tight transition-all",
                            item.active ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:bg-muted"
                        )}>
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="lg:col-span-3 space-y-8">
                    <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="italic uppercase">Identity Profile</CardTitle>
                            <CardDescription className="italic">How your account appears to team members.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex flex-col sm:flex-row gap-6">
                                <div className="h-24 w-24 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary font-black border-2 border-dashed border-primary/30">
                                    AVATAR
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-widest opacity-50">Full Alias</Label>
                                            <Input className="h-11 rounded-xl bg-muted/50 border-none font-bold" defaultValue="Admin User" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-black uppercase tracking-widest opacity-50">Email Frequency</Label>
                                            <Input className="h-11 rounded-xl bg-muted/50 border-none font-bold" defaultValue="Daily Summary" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest opacity-50">Primary Email</Label>
                                        <Input className="h-11 rounded-xl bg-muted/50 border-none font-bold font-mono" defaultValue="admin@pulsewatch.io" disabled />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-3">
                        <Button variant="ghost" className="rounded-xl font-bold italic uppercase px-8">Discard</Button>
                        <Button className="rounded-xl font-black italic uppercase px-12 shadow-xl shadow-primary/20">Save Changes</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

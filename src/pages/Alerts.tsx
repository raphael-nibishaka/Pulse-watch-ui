
import { AlertTriangle, Bell, Shield, Mail, Webhook, Smartphone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const alertChannels = [
    { name: "Email Notifications", desc: "Receive immediate alerts to your registered email address.", icon: Mail, enabled: true },
    { name: "Slack / Discord Webhooks", desc: "Push health events to your team discovery channels.", icon: Webhook, enabled: false },
    { name: "SMS / Phone Calls", desc: "Critical alerts for high-priority service failures.", icon: Smartphone, enabled: false },
];

export default function Alerts() {
    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-4xl font-black italic uppercase tracking-tighter">Alert Configurations</h1>
                <p className="text-muted-foreground font-medium italic mt-2">Define how PulseWatch should escalate infrastructure incidents.</p>
            </div>

            <div className="grid gap-6">
                <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 italic uppercase">
                            <Bell className="h-5 w-5 text-primary" />
                            Dispatch Channels
                        </CardTitle>
                        <CardDescription className="italic">Choose where you want to be notified when a heartbeat is missed.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {alertChannels.map((channel, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-border transition-all">
                                <div className="flex gap-4">
                                    <div className="h-12 w-12 rounded-xl bg-card flex items-center justify-center border shadow-sm">
                                        <channel.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{channel.name}</p>
                                        <p className="text-sm text-muted-foreground italic">{channel.desc}</p>
                                    </div>
                                </div>
                                <Switch checked={channel.enabled} />
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 italic uppercase">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Escalation Rules
                        </CardTitle>
                        <CardDescription className="italic">Define thresholds for anomaly detection.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-12 text-center space-y-4">
                        <div className="mx-auto h-20 w-20 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                            <Shield className="h-10 w-10" />
                        </div>
                        <p className="font-black italic uppercase tracking-tighter text-xl">Advanced Rules Locked</p>
                        <p className="text-muted-foreground max-w-sm mx-auto font-medium italic">
                            Custom escalation logic and multi-step failover detection is available on the <span className="text-primary font-bold">Enterprise Plan</span>.
                        </p>
                        <Button className="rounded-xl px-8 font-black uppercase italic shadow-lg shadow-primary/20">Upgrade Now</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

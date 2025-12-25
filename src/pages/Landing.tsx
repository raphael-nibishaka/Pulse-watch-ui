
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Activity,
  Shield,
  Zap,
  BarChart3,
  Bell,
  Globe,
  ArrowRight,
  CheckCircle2,
  MousePointer2,
  Layers,
  Search,
  Server,
  Smartphone,
  Cpu,
  Plus,
  Minus
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[60] border-b bg-background/80 backdrop-blur-xl">
        <div className="container px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="PulseWatch Logo" className="h-8 w-8 object-contain" />
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              PulseWatch
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild className="hidden sm:flex">
              <Link to="/login">Login</Link>
            </Button>
            <Button size="sm" className="rounded-full px-6" asChild>
              <Link to="/register">Start Monitoring</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-[-15%] left-[-5%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse-slow delay-500" />

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container px-4 relative">
          <div className="max-w-[1000px] mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in shadow-sm">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Built for Modern Infrastructure
            </div>

            <h1 className="text-6xl lg:text-8xl font-black italic tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/60 leading-[0.9]">
              NEVER MISS A <br />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]">HEARTBEAT.</span>
            </h1>

            <p className="max-w-[700px] mx-auto text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed font-medium">
              PulseWatch is the high-fidelity monitoring engine that keeps your global APIs and websites alive 24/7/365.
              Enterprise-grade precision, simple for everyone.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="h-16 px-10 rounded-2xl text-xl font-bold gap-3 shadow-2xl shadow-primary/30 transition-all hover:scale-105" asChild>
                <Link to="/register">
                  Get Started Free <ArrowRight className="h-6 w-6" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 rounded-2xl text-xl font-bold bg-background/50 backdrop-blur-sm border-2 transition-all hover:bg-muted" asChild>
                <Link to="/login">Watch Demo</Link>
              </Button>
            </div>

            {/* Mock Dashboard Preview */}
            <div className="mt-20 relative p-4 rounded-[2.5rem] bg-gradient-to-b from-border/50 to-transparent border shadow-2xl animate-fade-in-up">
               <div className="rounded-[1.5rem] overflow-hidden bg-card border shadow-inner aspect-[16/9] flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-primary/5 animate-pulse" />
                  <Activity className="h-24 w-24 text-primary opacity-20 animate-pulse" />
                  <div className="z-10 text-center">
                    <p className="text-sm font-bold opacity-40 uppercase tracking-widest mb-4">PulseWatch Real-time Stream</p>
                    <div className="flex gap-1 items-end h-16">
                      {[1,2,3,4,3,2,3,4,5,6,5,4,3,2,3,4,5,6,7,8,7,6,5,4,3,2,3,4,5].map((h, i) => (
                        <div key={i} className="w-1.5 bg-primary rounded-full animate-bounce" style={{ height: `${h * 10}%`, animationDelay: `${i * 100}ms` }} />
                      ))}
                    </div>
                  </div>
               </div>
               {/* Floating elements */}
               <div className="absolute -left-12 top-1/4 p-4 rounded-2xl bg-card border shadow-xl hidden lg:block animate-bounce delay-150">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Site UP: 99.9%</span>
                  </div>
               </div>
               <div className="absolute -right-12 bottom-1/4 p-4 rounded-2xl bg-card border shadow-xl hidden lg:block animate-bounce delay-300">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-blue-500" />
                    <span className="text-xs font-bold uppercase tracking-tighter">Latency: 24ms</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Logo Strip */}
      <section className="py-12 border-y bg-muted/20 opacity-60 grayscale hover:grayscale-0 transition-all">
        <div className="container px-4">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-8">Powering Next-Gen Infrastructure</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50">
            {[Server, Cpu, Smartphone, Layers, Globe].map((Icon, i) => (
              <Icon key={i} className="h-8 w-8" />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 container px-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[60%] bg-primary/5 skew-y-3 -z-10 rounded-[5rem]" />

        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter mb-6 underline decoration-primary/40 underline-offset-8">MONITORING REINVENTED.</h2>
          <p className="text-muted-foreground text-xl max-w-[600px] mx-auto font-medium">
            Stop guessing. Start knowing. Setup your global watch in seconds.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {[
            {
              step: "01",
              title: "Define Your Target",
              desc: "Enter your website URL or API endpoint. We support complex headers, body data, and custom port monitoring.",
              icon: MousePointer2
            },
            {
              step: "02",
              title: "Global Distribution",
              desc: "Choose from 25+ global check-points. We verify your service is fast for users from Tokyo to New York.",
              icon: Globe
            },
            {
              step: "03",
              title: "Smart Response",
              desc: "Get alerts via Webhooks, Slack, or SMS the millisecond anything deviates from your baseline.",
              icon: Bell
            }
          ].map((item, i) => (
            <div key={i} className="relative group">
              <div className="absolute -top-10 -left-6 text-9xl font-black text-primary/5 group-hover:text-primary/10 transition-colors -z-10 select-none">{item.step}</div>
              <div className="p-8 rounded-[2rem] bg-card/50 backdrop-blur-sm border shadow-xl hover:-translate-y-2 transition-all">
                <div className="h-14 w-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter italic">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium italic">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Dive Features */}
      <section id="features" className="py-32 container px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-7xl font-black italic tracking-tighter leading-none">
              REAL-TIME <br />
              VISIBILITY. <br />
              <span className="text-primary italic">ZERO LAG.</span>
            </h2>
            <div className="grid gap-6">
              {[
                { title: "Edge Analytics", desc: "Process millions of health checks at the edge with zero latency impact." },
                { title: "Anomaly Detection", desc: "Our AI identifies patterns of instability before a total failure occurs." },
                { title: "Custom Dashboards", desc: "Build tailored views for your engineering, product, and support teams." }
              ].map((f, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl border bg-card hover:border-primary/50 transition-colors">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">{f.title}</h4>
                    <p className="text-sm text-muted-foreground font-medium">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full animate-pulse-slow" />
             <div className="relative p-8 rounded-[3rem] bg-card border shadow-inner">
                <div className="flex items-center justify-between mb-8">
                  <div className="h-2 w-24 bg-muted rounded-full" />
                  <div className="flex gap-2">
                    <div className="h-4 w-4 rounded-full bg-rose-500/20 flex items-center justify-center">
                        <div className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                    </div>
                    <div className="h-4 w-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                       <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-primary/10" />
                          <div className="h-3 w-32 bg-muted rounded-full" />
                       </div>
                       <div className="h-3 w-12 bg-primary/30 rounded-full" />
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-muted/30 border-y relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />

        <div className="container px-4 text-center mb-16 relative">
          <h2 className="text-4xl lg:text-7xl font-black italic tracking-tight mb-4">SCALE UNLIMITED.</h2>
          <p className="text-muted-foreground text-xl font-medium">Plans that grow with your infrastructure.</p>
        </div>

        <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 relative">
          {[
            { name: "Starter", price: "0", feat: ["5 Monitors", "5m Intervals", "7-day History", "Email Alerts"], btn: "Get Started", link: "/register" },
            { name: "Pro", price: "29", feat: ["50 Monitors", "30s Intervals", "90-day History", "SMS & Slack", "API Access"], btn: "Upgrade to Pro", popular: true, link: "/checkout?plan=Pro" },
            { name: "Enterprise", price: "99", feat: ["Unlimited Monitors", "10s Intervals", "2-year History", "White-labeling", "Priority Support"], btn: "Contact Sales", link: "/checkout?plan=Enterprise" }
          ].map((plan, i) => (
            <div key={i} className={cn(
              "p-10 rounded-[2.5rem] border bg-card transition-all hover:scale-[1.02]",
              plan.popular ? "border-primary border-4 shadow-2xl relative" : "shadow-xl"
            )}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full">
                  Elite Choice
                </div>
              )}
              <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center gap-1 mb-8">
                <span className="text-5xl font-black">${plan.price}</span>
                <span className="text-muted-foreground font-bold">/mo</span>
              </div>
              <ul className="text-left space-y-4 mb-10">
                {plan.feat.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 font-medium italic text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button className={cn("w-full h-14 rounded-2xl text-lg font-bold shadow-lg", !plan.popular && "bg-muted text-foreground hover:bg-muted/80")} asChild>
                <Link to={plan.link}>{plan.btn}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 container px-4 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter mb-4 uppercase">FAQS.</h2>
          <p className="text-muted-foreground font-medium italic">Everything you need to know about PulseWatch monitoring.</p>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {[
            { q: "How fast are the uptime checks?", a: "Our Pro plan offers checks every 30 seconds, while Enterprise users can go as low as 10 seconds. Starter users get checks every 5 minutes." },
            { q: "Can I monitor internal APIs?", a: "Yes, we provide lightweight agents that you can install within your private network to securely report health metadata back to your PulseWatch dashboard." },
            { q: "What happens if my site goes down?", a: "PulseWatch immediately triggers a multi-region re-verification. If the downtime is confirmed, we alert you via Email, Slack, or SMS within seconds." },
            { q: "Is there a limit on alerts?", a: "Starter plans have basic limits, but Pro and Enterprise plans enjoy unmetered alerting across all supported channels." },
            { q: "Do you offer custom integrations?", a: "Absolutely. Our rich REST API and Webhook system allow you to integrate PulseWatch data into any third-party tool or custom SOC dashboard." }
          ].map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border rounded-[1.5rem] bg-card/50 overflow-hidden px-6">
              <AccordionTrigger className="text-left font-black italic uppercase tracking-tight hover:no-underline py-6">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-medium italic pb-6">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CTA Final */}
      <section className="py-32 relative overflow-hidden text-center">
         <div className="container px-4">
            <h2 className="text-5xl lg:text-9xl font-black italic tracking-tighter mb-12 leading-none">
                READY TO <br />
                GO <span className="text-primary underline decoration-primary/20">LIVE?</span>
            </h2>
            <Button size="lg" className="h-20 px-16 rounded-[2rem] text-3xl font-black shadow-2xl shadow-primary/40 hover:scale-105 transition-all" asChild>
                <Link to="/register">JOIN PULSEWATCH</Link>
            </Button>
         </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t bg-card/50">
        <div className="container px-4 flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="PulseWatch Logo" className="h-10 w-10 object-contain" />
              <span className="text-2xl font-black italic uppercase tracking-tighter">PulseWatch</span>
            </div>
            <p className="text-muted-foreground max-w-[300px] font-medium leading-relaxed italic">
              Empowering engineers with the clearest visibility into their digital world.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h5 className="font-black text-xs uppercase tracking-widest text-primary">Product</h5>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Uptime</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Monitoring</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Alerting</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-black text-xs uppercase tracking-widest text-primary">Resources</h5>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Docs</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h5 className="font-black text-xs uppercase tracking-widest text-primary">Legal</h5>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container px-4 mt-20 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">
            <p>© 2025 PulseWatch Engineering Group.</p>
            <div className="flex gap-8">
                <a href="#" className="hover:text-primary">Twitter</a>
                <a href="#" className="hover:text-primary">GitHub</a>
                <a href="#" className="hover:text-primary">Discord</a>
            </div>
        </div>
      </footer>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

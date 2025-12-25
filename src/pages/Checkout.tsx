
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  CreditCard,
  ShieldCheck,
  Lock,
  CheckCircle2,
  ArrowRight,
  Loader2
} from "lucide-react";
import { toast } from "sonner";

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan") || "Pro";
  const price = plan === "Enterprise" ? "99" : "29";

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsLoading(false);
    setIsSuccess(true);
    toast.success("Payment successful!");

    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center space-y-6 animate-fade-in">
          <div className="mx-auto h-24 w-24 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-8">
            <CheckCircle2 className="h-16 w-16" />
          </div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Welcome to {plan}!</h1>
          <p className="text-muted-foreground text-xl max-w-md mx-auto">
            Your account has been upgraded. Redirecting you to your new dashboard...
          </p>
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary mt-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-20 px-4">
      <div className="max-w-[1000px] mx-auto grid lg:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div className="space-y-8 animate-fade-in">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-8 group">
              <img src="/logo.png" alt="Logo" className="h-8 w-8 group-hover:rotate-12 transition-transform" />
              <span className="text-xl font-black italic uppercase tracking-tighter">PulseWatch Checkout</span>
            </Link>
            <h1 className="text-4xl font-black italic tracking-tighter uppercase mb-4">Complete Your Upgrade</h1>
            <p className="text-muted-foreground font-medium italic">You're one step away from 10x monitoring precision.</p>
          </div>

          <Card className="border-none shadow-xl overflow-hidden">
            <CardHeader className="bg-primary/5 border-b">
              <CardTitle className="flex justify-between items-center italic">
                <span>{plan} Plan</span>
                <span className="text-2xl font-black">${price}/mo</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4 font-medium italic">
              <div className="flex justify-between items-center text-sm">
                <span>Service Subscription</span>
                <span>${price}.00</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Tax (VAT 0%)</span>
                <span>$0.00</span>
              </div>
              <div className="h-px bg-border my-2" />
              <div className="flex justify-between items-center text-lg font-black uppercase tracking-tighter">
                <span>Total Due</span>
                <span className="text-primary">${price}.00</span>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {[
              { icon: ShieldCheck, text: "SSL Encrypted Secure Payment" },
              { icon: Lock, text: "No Card Data Stored on PulseWatch" },
              { icon: CheckCircle2, text: "Cancel Anytime with 1-Click" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                <item.icon className="h-4 w-4 text-emerald-500" />
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        <Card className="border-none shadow-2xl p-2 bg-card/80 backdrop-blur-xl animate-fade-in delay-150">
          <CardHeader>
            <CardTitle className="text-2xl font-black italic uppercase tracking-tighter">Credit Card Information</CardTitle>
            <CardDescription className="font-medium italic">Secure your account with our encrypted payment processor.</CardDescription>
          </CardHeader>
          <form onSubmit={handlePayment}>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="card-name" className="text-xs font-black uppercase tracking-widest">Cardholder Name</Label>
                <Input id="card-name" placeholder="JOHN DOE" className="h-12 bg-muted/50 border-none font-bold uppercase" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="card-number" className="text-xs font-black uppercase tracking-widest">Card Number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                  <Input id="card-number" placeholder="4242 4242 4242 4242" className="h-12 pl-10 bg-muted/50 border-none font-mono font-bold" maxLength={19} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry" className="text-xs font-black uppercase tracking-widest">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" className="h-12 bg-muted/50 border-none font-mono font-bold text-center" maxLength={5} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc" className="text-xs font-black uppercase tracking-widest">CVC / CVV</Label>
                  <Input id="cvc" placeholder="***" className="h-12 bg-muted/50 border-none font-mono font-bold text-center" maxLength={4} required />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-primary/5 flex items-start gap-3">
                <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Activity className="h-3 w-3 text-primary" />
                </div>
                <p className="text-[10px] font-bold italic text-muted-foreground">
                  By clicking "Pay Now", you authorize PulseWatch to charge your card for ${price}/month until you cancel. Your first check will trigger immediately.
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full h-16 rounded-2xl text-xl font-black shadow-lg shadow-primary/20 gap-2" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    AUTHORIZING...
                  </>
                ) : (
                  <>
                    PAY ${price}.00 NOW <ArrowRight className="h-6 w-6" />
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

function Activity(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

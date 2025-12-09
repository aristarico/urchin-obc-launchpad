import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <section className="relative py-20 md:py-28 bg-secondary overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-primary/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Stay Connected
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-accent">
            Subscribe to Our Newsletter
          </h2>
          <p className="mt-4 text-foreground/70">
            Get the latest updates on innovations, events, and opportunities delivered to your inbox.
          </p>
          
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="relative flex-1">
              {/* Warm glow behind input */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/20 via-primary/20 to-accent/20 blur-sm" />
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="relative bg-background/80 border-border/50 focus:border-accent/50 text-foreground placeholder:text-foreground/40 h-12"
                required
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-8 bg-primary hover:bg-primary/80 text-primary-foreground group"
            >
              Subscribe
              <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          
          <p className="mt-4 text-xs text-foreground/50">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

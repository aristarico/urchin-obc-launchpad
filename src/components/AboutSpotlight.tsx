import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSpotlight = () => {
  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* Background gradient accents */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/5 to-transparent" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-accent/5 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Who We Are
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent leading-tight">
              About URCHIN'OBC
            </h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              URCHIN'OBC is a talent-driven and technology-focused innovation hub registered as a private limited company by guarantee.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <span className="text-sm text-foreground/60">Founded</span>
                <p className="text-lg font-semibold text-accent">May 2024</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-foreground/60">Founder</span>
                <p className="text-lg font-semibold text-accent">Romeo Clement</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-foreground/60">CEO</span>
                <p className="text-lg font-semibold text-accent">Faith Beatrice Akinyi</p>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-foreground/60">Headquarters</span>
                <p className="text-lg font-semibold text-accent">Nairobi, Kenya</p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border/30">
              <p className="text-sm text-foreground/60 mb-3">Subsidiaries</p>
              <p className="text-foreground/80">
                The Bream Records, The Light Bender Studios, South-West Hive, and Foundation URCHIN.
              </p>
            </div>
            
            <div className="mt-6">
              <p className="text-sm text-foreground/60 mb-3">Operating Sectors</p>
              <p className="text-foreground/80">
                Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
              </p>
            </div>
            
            <Button className="mt-10 group bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-6 text-base">
              Learn More
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          {/* Image/Visual Side */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              {/* Abstract warm-toned background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(193,170,144,0.3)_0%,_transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(105,84,65,0.4)_0%,_transparent_60%)]" />
              
              {/* Decorative elements */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full bg-primary-foreground/10 blur-3xl" />
              
              {/* Grid pattern overlay */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `linear-gradient(rgba(193,170,144,0.1) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(193,170,144,0.1) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }} />
              
              {/* Central content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-7xl md:text-8xl font-bold text-accent/30">U</span>
                  <p className="text-sm uppercase tracking-[0.3em] text-accent/50 mt-2">OBC</p>
                </div>
              </div>
              
              {/* Warm glow border */}
              <div className="absolute inset-0 rounded-lg ring-1 ring-accent/20" />
            </div>
            
            {/* Floating accent */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary rounded-lg shadow-2xl flex items-center justify-center">
              <span className="text-2xl font-bold text-accent">2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpotlight;

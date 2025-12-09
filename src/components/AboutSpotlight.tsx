import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const AboutSpotlight = () => {
  return (
    <section className="relative py-16 md:py-20 bg-background overflow-hidden">
      {/* Background gradient accents */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/5 to-transparent" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-accent/5 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Who We Are
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl lg:text-4xl font-bold text-accent leading-tight">
              About URCHIN'OBC
            </h2>
            <p className="mt-4 text-base text-foreground/80 leading-relaxed">
              URCHIN'OBC is a talent-driven and technology-focused innovation hub registered as a private limited company by guarantee.
            </p>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="space-y-0.5">
                <span className="text-xs text-foreground/60">Founded</span>
                <p className="text-base font-semibold text-accent">May 2024</p>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs text-foreground/60">Founder</span>
                <p className="text-base font-semibold text-accent">Romeo Clement</p>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs text-foreground/60">CEO</span>
                <p className="text-base font-semibold text-accent">Faith Beatrice Akinyi</p>
              </div>
              <div className="space-y-0.5">
                <span className="text-xs text-foreground/60">Headquarters</span>
                <p className="text-base font-semibold text-accent">Nairobi, Kenya</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-border/30">
              <p className="text-xs text-foreground/60 mb-2">Subsidiaries</p>
              <p className="text-sm text-foreground/80">
                The Bream Records, The Light Bender Studios, South-West Hive, and Foundation URCHIN.
              </p>
            </div>
            
            <div className="mt-4">
              <p className="text-xs text-foreground/60 mb-2">Operating Sectors</p>
              <p className="text-sm text-foreground/80">
                Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
              </p>
            </div>
            
            <Button className="mt-8 group bg-primary hover:bg-primary/80 text-primary-foreground px-6 py-5 text-sm">
              Learn More
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          {/* Image Side */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=600&fit=crop"
                alt="Team collaboration at URCHIN'OBC innovation hub"
                className="w-full h-full object-cover"
              />
              
              {/* Warm overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              
              {/* Warm glow border */}
              <div className="absolute inset-0 rounded-lg ring-1 ring-accent/20" />
            </div>
            
            {/* Floating accent */}
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-primary rounded-lg shadow-2xl flex items-center justify-center">
              <span className="text-xl font-bold text-accent">2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpotlight;
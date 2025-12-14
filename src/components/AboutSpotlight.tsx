import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import aboutImage from "@/assets/Images/HomePage/AboutUsSection/URCHINOBCaboutimage.png";

const AboutSpotlight = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Our Identity
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent leading-tight">
              Who We Are
            </h2>
            <p className="mt-6 text-base text-foreground/80 leading-relaxed">
              URCHIN'OBC is a talent-driven and technology-focused innovation hub registered as a private limited company by guarantee.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">Founded</span>
                <p className="text-lg font-semibold text-accent">May 2024</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">Founder</span>
                <p className="text-lg font-semibold text-accent">Romeo Clement</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">CEO</span>
                <p className="text-lg font-semibold text-accent">Faith Beatrice</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">Headquarters</span>
                <p className="text-lg font-semibold text-accent">Nairobi, Kenya</p>
              </div>
            </div>
            
            <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary">
              <p className="text-sm text-foreground/60 mb-2">Operating Sectors</p>
              <p className="text-foreground/80">
                Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
              </p>
            </div>
            
            <Button 
              onClick={() => navigate("/about")}
              className="mt-8 group bg-primary hover:bg-primary/80 text-primary-foreground px-6 py-5 text-sm"
            >
              Learn More
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
          
          {/* Image Side */}
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/3] rounded-xl overflow-hidden">
              <img
                src={aboutImage}
                alt="Team collaboration at URCHIN'OBC innovation hub"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpotlight;
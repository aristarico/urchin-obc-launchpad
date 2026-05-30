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
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent leading-tight">
              Our Identity
            </h2>
            <p className="mt-6 text-base text-foreground/80 leading-relaxed">
              URCHIN'OBC is a multidisciplinary creative and innovation ecosystem empowering Africa's next generation of talent through media, arts, technology, and enterprise development.
            </p>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">Founded</span>
                <p className="text-lg font-semibold text-accent">May 2024</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
                <span className="text-xs text-foreground/60">Founder/President</span>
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
            
            <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-primary/10 to-transparent  border-primary">
              <p className="text-sm text-foreground/60 mb-2">Operating Sectors</p>
              <p className="text-foreground/80">
                Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
              </p>
            </div>
            
          </div>
          
          {/* Image Side */}
          <div className="order-1 lg:order-2 relative flex justify-center items-center">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl relative border-2 border-border/30">
              <img
                src={aboutImage}
                alt="URCHIN'OBC Logo"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpotlight;

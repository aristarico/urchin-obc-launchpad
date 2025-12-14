import { ArrowUpRight } from "lucide-react";
import cropDiseaseImage from "@/assets/Images/HomePage/TrendingInnovations/CropDiseaseDetectionApp.jpg";
import trafficDetectionImage from "@/assets/Images/HomePage/TrendingInnovations/TrafficDetectionSystem.jpg";

interface Innovation {
  id: number;
  title: string;
  category: string;
  image: string;
}

const innovations: Innovation[] = [
  {
    id: 1,
    title: "Crop Disease Detection App",
    category: "AgriTech",
    image: cropDiseaseImage,
  },
  {
    id: 2,
    title: "Traffic Detection System",
    category: "EdTech",
    image: trafficDetectionImage,
  },
 ];

const InnovationCard = ({ innovation }: { innovation: Innovation }) => {
  return (
    <div
      className="group relative rounded-xl overflow-hidden bg-background/30 border border-border/30 hover:border-accent/30 transition-all duration-500"
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        {/* Image */}
        <img
          src={innovation.image}
          alt={innovation.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Warm overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />
        
        {/* Futuristic accent line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-block px-3 py-1 text-xs uppercase tracking-wider bg-primary/50 text-accent rounded-full mb-3">
              {innovation.category}
            </span>
            <h3 className="text-xl md:text-2xl font-semibold text-accent group-hover:text-primary-foreground transition-colors duration-300">
              {innovation.title}
            </h3>
          </div>
          
          <button className="p-3 rounded-full bg-primary/30 text-accent group-hover:bg-accent group-hover:text-background transition-all duration-300">
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      {/* Side rim light effect */}
      <div className="absolute top-0 bottom-0 right-0 w-0.5 bg-gradient-to-b from-transparent via-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
};

const TrendingInnovations = () => {
  return (
    <section className="relative pt-8 md:pt-12 pb-12 md:pb-16 bg-secondary overflow-hidden">
      {/* Subtle glow accents */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Innovation Showcase
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Trending Innovations
          </h2>
          <p className="mt-4 text-foreground/70">
            Discover the latest groundbreaking projects from our innovation hub.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {innovations.map((innovation) => (
            <InnovationCard key={innovation.id} innovation={innovation} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingInnovations;
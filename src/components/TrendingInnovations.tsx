import { ArrowUpRight } from "lucide-react";
import cropDiseaseImage from "@/assets/Images/HomePage/TrendingInnovations/CropDiseaseDetectionApp.jpg";
import trafficDetectionImage from "@/assets/Images/HomePage/TrendingInnovations/TrafficDetectionSystem.jpg";
import cleanGridImage from "@/assets/Images/HomePage/TrendingInnovations/CleanGrid.png";
import finTechWalletImage from "@/assets/Images/HomePage/TrendingInnovations/FinTechWallet.png";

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
    category: "GovTech",
    image: trafficDetectionImage,
  },
  {
    id: 3,
    title: "Smart Grid Energy Platform",
    category: "CleanTech",
    image: cleanGridImage,
  },
  {
    id: 4,
    title: "FinTech Unified Wallet",
    category: "FinTech",
    image: finTechWalletImage,
  },
];

const InnovationCard = ({ innovation }: { innovation: Innovation }) => {
  return (
    <div
      className="group relative bg-background border border-border flex flex-col hover:border-accent transition-colors duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden relative bg-secondary">
        {/* Image */}
        <img
          src={innovation.image}
          alt={innovation.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        <div className="absolute top-4 left-4 bg-background border border-border px-2 py-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent flex items-center gap-2">
            {innovation.category}
          </span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-accent group-hover:text-primary-foreground transition-colors duration-300 leading-tight">
            {innovation.title}
          </h3>
        </div>
        
        <button className="flex items-center justify-center w-10 h-10 bg-secondary border border-border group-hover:bg-accent group-hover:border-accent group-hover:text-background transition-colors duration-300 shrink-0">
          <ArrowUpRight className="w-5 h-5 text-accent group-hover:text-background transition-colors" />
        </button>
      </div>
    </div>
  );
};

const TrendingInnovations = () => {
  return (
    <section className="py-24 bg-secondary border-b border-border relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-3">
              <span className="w-8 h-0.5 bg-accent"></span> Innovation Showcase
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Trending Innovations
            </h2>
            <p className="mt-4 text-foreground/80 font-light text-lg">
              Discover the latest groundbreaking projects from our innovation hub.
            </p>
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {innovations.map((innovation) => (
            <InnovationCard key={innovation.id} innovation={innovation} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingInnovations;
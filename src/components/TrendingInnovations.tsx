import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";

interface Innovation {
  id: number;
  title: string;
  category: string;
  videoUrl: string;
  thumbnail: string;
}

const innovations: Innovation[] = [
  {
    id: 1,
    title: "Smart Agriculture Platform",
    category: "AgriTech",
    videoUrl: "https://player.vimeo.com/video/824804225?background=1&autoplay=1&loop=1&muted=1",
    thumbnail: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Digital Learning Hub",
    category: "EdTech",
    videoUrl: "https://player.vimeo.com/video/517077946?background=1&autoplay=1&loop=1&muted=1",
    thumbnail: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Community Health App",
    category: "HealthTech",
    videoUrl: "https://player.vimeo.com/video/374265101?background=1&autoplay=1&loop=1&muted=1",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Renewable Energy Monitor",
    category: "CleanTech",
    videoUrl: "https://player.vimeo.com/video/420802127?background=1&autoplay=1&loop=1&muted=1",
    thumbnail: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop",
  },
];

const InnovationCard = ({ innovation }: { innovation: Innovation }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative rounded-xl overflow-hidden bg-background/30 border border-border/30 hover:border-accent/30 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        {/* Thumbnail (visible when not hovered) */}
        <img
          src={innovation.thumbnail}
          alt={innovation.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
        />
        
        {/* Video (visible when hovered) */}
        {isHovered && (
          <iframe
            src={innovation.videoUrl}
            className="absolute inset-0 w-full h-full object-cover"
            allow="autoplay; fullscreen"
            frameBorder="0"
          />
        )}
        
        {/* Play icon overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}>
          <div className="w-16 h-16 rounded-full bg-primary/50 flex items-center justify-center backdrop-blur-sm">
            <Play className="w-6 h-6 text-accent fill-accent" />
          </div>
        </div>
        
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
    <section className="relative pt-12 md:pt-16 pb-24 md:pb-32 bg-secondary overflow-hidden">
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
import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Talent {
  id: number;
  name: string;
  category: string;
  image: string;
}

const talents: Talent[] = [
  { id: 1, name: "Alex Mwangi", category: "Music Producer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" },
  { id: 2, name: "Sarah Ochieng", category: "Visual Artist", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop" },
  { id: 3, name: "James Kiprotich", category: "Tech Innovator", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop" },
  { id: 4, name: "Grace Wanjiku", category: "Content Creator", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop" },
  { id: 5, name: "David Otieno", category: "Filmmaker", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop" },
  { id: 6, name: "Mercy Akinyi", category: "Vocalist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop" },
];

const FeaturedTalents = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 300);
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Our Community
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
              Featured Talents
            </h2>
          </div>
          
          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full border border-border/50 transition-all duration-300 ${
                canScrollLeft 
                  ? "hover:bg-primary/30 hover:border-accent/50 text-foreground" 
                  : "opacity-30 cursor-not-allowed text-foreground/50"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`p-3 rounded-full border border-border/50 transition-all duration-300 ${
                canScrollRight 
                  ? "hover:bg-primary/30 hover:border-accent/50 text-foreground" 
                  : "opacity-30 cursor-not-allowed text-foreground/50"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Slider */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {talents.map((talent) => (
            <div
              key={talent.id}
              className="flex-shrink-0 w-[280px] md:w-[300px] group snap-start"
            >
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden">
                <img
                  src={talent.image}
                  alt={talent.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Warm gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-xs uppercase tracking-widest text-accent/80">
                    {talent.category}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-accent group-hover:text-primary-foreground transition-colors duration-300">
                    {talent.name}
                  </h3>
                </div>
                
                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-xl ring-1 ring-accent/10 group-hover:ring-accent/30 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile Navigation Dots */}
        <div className="flex md:hidden justify-center gap-2 mt-6">
          {talents.slice(0, 4).map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-foreground/30"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTalents;

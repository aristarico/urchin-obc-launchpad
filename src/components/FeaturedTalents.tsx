import { useEffect, useRef } from "react";
import WambuiKariukiImage from "@/assets/Images/HomePage/FeaturedTalents/WambuiKariuki.jpg";
import MikeMokayaImage from "@/assets/Images/HomePage/FeaturedTalents/MikeMokaya.jpg";
import stephenMwangiImage from "@/assets/Images/HomePage/FeaturedTalents/StephenMwangi.jpg";

interface Talent {
  id: number;
  name: string;
  category: string;
  image: string;
}

const talents: Talent[] = [
  { id: 1, name: "Wambui Kariuki", category: "Mental Health", image: WambuiKariukiImage },
  { id: 2, name: "Mike Mokaya", category: "Vocalist", image: MikeMokayaImage },
  { id: 3, name: "Stephen Mwangi", category: "Developer", image: stephenMwangiImage },
];

const FeaturedTalents = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const scroll = () => {
      scrollPosition += scrollSpeed;
      
      // Reset when we've scrolled half the content (since content is duplicated)
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(scroll);
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="relative py-24 bg-secondary border-b border-border overflow-hidden">
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-3">
             <span className="w-8 h-0.5 bg-accent"></span> Our Community
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Talents
          </h2>
        </div>
      </div>
      
      {/* Auto-scrolling Slider */}
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Duplicate talents for seamless loop */}
        {[...talents, ...talents].map((talent, index) => (
          <div
            key={`${talent.id}-${index}`}
            className="flex-shrink-0 w-[260px] md:w-[300px] group bg-background border border-border flex flex-col transition-colors duration-300 hover:border-accent"
          >
            <div className="relative aspect-[4/5] bg-background p-2 border-b border-border">
              <img
                src={talent.image}
                alt={talent.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0 duration-500"
              />
              <div className="absolute top-4 right-4 bg-background border border-border px-3 py-1">
                 <span className="text-xs font-bold uppercase tracking-widest text-accent">Talent</span>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-foreground/50 mb-2 block">
                {talent.category}
              </span>
              <h3 className="text-xl font-bold text-accent group-hover:text-primary-foreground transition-colors duration-300">
                {talent.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTalents;
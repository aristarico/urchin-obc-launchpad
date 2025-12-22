import { useEffect, useRef } from "react";
import WambuiKariukiImage from "@/assets/Images/HomePage/FeaturedTalents/WambuiKariuki.jpg";
import MikeMokayaImage from "@/assets/Images/HomePage/FeaturedTalents/MikeMokaya.jpg";
import stephenMwangiImage from "@/assets/Images/HomePage/FeaturedTalents/StephenMwangi.jpg";
import bettyMumoImage from "@/assets/Images/HomePage/FeaturedTalents/BettyMumo.jpg";

interface Talent {
  id: number;
  name: string;
  category: string;
  image: string;
}

const talents: Talent[] = [
  { id: 1, name: "Wambui Kariuki", category: "Mental Health ", image: WambuiKariukiImage },
  { id: 2, name: "Mike Mokaya", category: "Vocalist", image: MikeMokayaImage },
  { id: 3, name: "Stephen Mwangi", category: "Developer", image: stephenMwangiImage },
  { id: 4, name: "Betty Mumo", category: "Content Creator", image: bettyMumoImage },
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
    <section className="relative pt-12 pb-24 md:pt-16 md:pb-32 bg-background overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 via-transparent to-secondary/30" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 mb-12">
        <div className="text-center -mt-4">
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Our Community
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Featured Talents
          </h2>
        </div>
      </div>
      
      {/* Auto-scrolling Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* Duplicate talents for seamless loop */}
        {[...talents, ...talents].map((talent, index) => (
          <div
            key={`${talent.id}-${index}`}
            className="flex-shrink-0 w-[260px] md:w-[280px] group"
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
    </section>
  );
};

export default FeaturedTalents;
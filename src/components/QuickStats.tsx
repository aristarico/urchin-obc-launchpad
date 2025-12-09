import { useEffect, useRef, useState } from "react";
import { Users, Lightbulb, Heart, Building2 } from "lucide-react";

interface Stat {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { icon: Users, value: 120, suffix: "+", label: "Talents Supported" },
  { icon: Lightbulb, value: 40, suffix: "+", label: "Innovations Submitted" },
  { icon: Heart, value: 10, suffix: "+", label: "Community Projects" },
  { icon: Building2, value: 4, suffix: "", label: "Subsidiaries" },
];

const CountUpNumber = ({ end, suffix, isVisible }: { end: number; suffix: string; isVisible: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, isVisible]);

  return (
    <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent">
      {count}{suffix}
    </span>
  );
};

const QuickStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 bg-secondary">
      {/* Subtle warm glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 p-4 rounded-full bg-primary/20 group-hover:bg-primary/30 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(193,170,144,0.2)]">
                <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-accent" />
              </div>
              <CountUpNumber end={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              <p className="mt-2 text-sm md:text-base text-foreground/70 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickStats;

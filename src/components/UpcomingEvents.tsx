import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Event {
  id: number;
  title: string;
  date: string;
  month: string;
  location: string;
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Innovation Summit 2026",
    date: "28",
    month: "Feb",
    location: "Nairobi, Kenya",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Creative Workshop Series",
    date: "22",
    month: "March",
    location: "Virtual Event",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Talent Showcase Night",
    date: "05",
    month: "April",
    location: "Mombasa, Kenya",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
  },
];

const UpcomingEvents = () => {
  return (
    <section className="relative pt-12 pb-12 md:pt-16 md:pb-16 bg-background overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-secondary/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary-foreground">
            Mark Your Calendar
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent drop-shadow-lg">
            Upcoming Events
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group relative rounded-xl overflow-hidden bg-secondary/80 border border-border/50 hover:border-accent/50 transition-all duration-500 shadow-lg"
            >
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              
              {/* Date Badge */}
              <div className="absolute top-4 left-4 flex flex-col items-center bg-primary backdrop-blur-sm rounded-lg px-4 py-2 shadow-xl border border-accent/20">
                <span className="text-2xl font-bold text-primary-foreground">{event.date}</span>
                <span className="text-xs uppercase tracking-wider text-primary-foreground font-semibold">{event.month}</span>
              </div>
              
              {/* Content */}
              <div className="p-4 bg-background/95 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-accent group-hover:text-primary-foreground transition-colors duration-300 mb-2">
                  {event.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="font-medium">{event.location}</span>
                </div>
                
                <Button className="mt-3 w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
                  Learn More
                </Button>
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          <Button variant="outline" className="group border-2 border-accent/50 hover:border-accent text-accent hover:text-primary-foreground hover:bg-accent font-semibold px-6 py-2 shadow-md">
            View All Events
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;

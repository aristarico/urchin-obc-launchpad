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
    title: "Innovation Summit 2024",
    date: "15",
    month: "Dec",
    location: "Nairobi, Kenya",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Creative Workshop Series",
    date: "22",
    month: "Dec",
    location: "Virtual Event",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Talent Showcase Night",
    date: "05",
    month: "Jan",
    location: "Mombasa, Kenya",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
  },
];

const UpcomingEvents = () => {
  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-secondary/50 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Mark Your Calendar
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
              Upcoming Events
            </h2>
          </div>
          
          <Button variant="outline" className="group border-border/50 hover:border-accent/50 text-foreground hover:text-accent">
            View All Events
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group relative rounded-xl overflow-hidden bg-secondary/50 border border-border/30 hover:border-accent/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              
              {/* Date Badge */}
              <div className="absolute top-4 left-4 flex flex-col items-center bg-primary/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                <span className="text-2xl font-bold text-accent">{event.date}</span>
                <span className="text-xs uppercase tracking-wider text-primary-foreground">{event.month}</span>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-accent group-hover:text-primary-foreground transition-colors duration-300 mb-2">
                  {event.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-foreground/60">
                  <Calendar className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
                
                <Button className="mt-4 w-full bg-primary/50 hover:bg-primary text-accent hover:text-primary-foreground transition-all duration-300">
                  Learn More
                </Button>
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;

import { GraduationCap, Cpu, Film, Palette, Users, FlaskConical } from "lucide-react";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: GraduationCap,
    title: "Talent Development",
    description: "Nurturing emerging talents through mentorship, training, and career guidance programs.",
  },
  {
    icon: Cpu,
    title: "Innovation & Technology Hub",
    description: "Providing resources and support for tech innovations and digital transformation.",
  },
  {
    icon: Film,
    title: "Creative Media Services",
    description: "Professional video production, photography, and multimedia content creation.",
  },
  {
    icon: Palette,
    title: "Branding & Advertising",
    description: "Strategic brand development, marketing campaigns, and social media management.",
  },
  {
    icon: Users,
    title: "Community Empowerment",
    description: "Building stronger communities through education, resources, and collaborative initiatives.",
  },
  {
    icon: FlaskConical,
    title: "Research & Tech Incubation",
    description: "Supporting research projects and incubating technology-driven startups.",
  },
];

const ProgramsServices = () => {
  return (
    <section className="relative py-24 md:py-32 bg-secondary overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            What We Offer
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
            Programs & Services
          </h2>
          <p className="mt-4 text-foreground/70">
            Comprehensive solutions designed to empower talents, drive innovation, and build sustainable communities.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative p-8 bg-background/50 rounded-xl border border-border/30 hover:border-accent/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(193,170,144,0.1)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Warm glow on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-lg bg-primary/30 flex items-center justify-center mb-6 group-hover:bg-primary/50 transition-colors duration-500 group-hover:shadow-[0_0_20px_rgba(193,170,144,0.2)]">
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                
                <h3 className="text-xl font-semibold text-accent mb-3 group-hover:text-primary-foreground transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsServices;

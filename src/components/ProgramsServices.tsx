interface Service {
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    title: "Talent Development",
    description: "Nurturing emerging talents through mentorship, training, and career guidance programs.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
  },
  {
    title: "Innovation & Technology Hub",
    description: "Providing resources and support for tech innovations and digital transformation.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
  },
  {
    title: "Creative Media Services",
    description: "Professional video production, photography, and multimedia content creation.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop",
  },
  {
    title: "Branding & Advertising",
    description: "Strategic brand development, marketing campaigns, and social media management.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
  },
  {
    title: "Community Empowerment",
    description: "Building stronger communities through education, resources, and collaborative initiatives.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop",
  },
  {
    title: "Research & Tech Incubation",
    description: "Supporting research projects and incubating technology-driven startups.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
  },
];

const ProgramsServices = () => {
  return (
    <section className="relative pt-12 md:pt-16 pb-24 md:pb-32 bg-secondary overflow-hidden">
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
              className="group relative rounded-xl overflow-hidden bg-background/50 border border-border/30 hover:border-accent/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(193,170,144,0.1)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Warm overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="relative z-10 p-6 -mt-16">
                <h3 className="text-xl font-semibold text-accent mb-3 group-hover:text-primary-foreground transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-foreground/70 leading-relaxed text-sm">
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
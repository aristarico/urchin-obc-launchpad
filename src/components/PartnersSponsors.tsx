const partners = [
  { name: "Partner 1", logo: "P1" },
  { name: "Partner 2", logo: "P2" },
  { name: "Partner 3", logo: "P3" },
  { name: "Partner 4", logo: "P4" },
  { name: "Partner 5", logo: "P5" },
  { name: "Partner 6", logo: "P6" },
  { name: "Partner 7", logo: "P7" },
  { name: "Partner 8", logo: "P8" },
];

const PartnersSponsors = () => {
  return (
    <section className="relative py-16 md:py-20 bg-background overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/50 via-background to-secondary/50" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Trusted By
          </span>
          <h2 className="mt-4 text-2xl md:text-3xl font-bold text-accent">
            Partners & Sponsors
          </h2>
        </div>
        
        {/* Auto-scrolling logo strip */}
        <div className="relative overflow-hidden">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          
          <div className="flex animate-scroll">
            {/* First set of logos */}
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 mx-8 group"
              >
                <div className="w-32 h-20 flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 grayscale hover:grayscale-0">
                  <span className="text-2xl font-bold text-foreground/30 group-hover:text-accent transition-colors duration-300">
                    {partner.logo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSponsors;

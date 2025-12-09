const partners = [
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/512px-Microsoft_logo.svg.png" },
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/512px-Google_2015_logo.svg.png" },
  { name: "Safaricom", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Safaricom_logo.svg/512px-Safaricom_logo.svg.png" },
  { name: "African Development Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/African_Development_Bank_logo.svg/512px-African_Development_Bank_logo.svg.png" },
  { name: "UNESCO", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/UNESCO_logo.svg/512px-UNESCO_logo.svg.png" },
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/512px-Meta_Platforms_Inc._logo.svg.png" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/512px-Amazon_logo.svg.png" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/512px-IBM_logo.svg.png" },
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
                <div className="w-36 h-20 flex items-center justify-center bg-secondary/30 rounded-lg border border-border/20 hover:border-accent/30 transition-all duration-300 grayscale hover:grayscale-0 p-4">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  />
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
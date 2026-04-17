import talentDevelopmentImage from "@/assets/Images/HomePage/ProgramsServicesSection/TalentDevelopmentImage.jpg";
import innovationTechnologyHubImage from "@/assets/Images/HomePage/ProgramsServicesSection/InnovationTechnologyHubImage.jpg";
import creativeMediaServicesImage from "@/assets/Images/HomePage/ProgramsServicesSection/CreativeMediaServicesImage.jpg";
import brandingAdvertisingImage from "@/assets/Images/HomePage/ProgramsServicesSection/BrandingandAdvertisisngImage.jpg";
import communityDevelopmentImage from "@/assets/Images/HomePage/ProgramsServicesSection/CommunityDevelopmentImage.jpg";
import researchTechIncubationImage from "@/assets/Images/HomePage/ProgramsServicesSection/ResearchandTechIncubationImage.jpg";
import { ArrowRight } from "lucide-react";

interface Service {
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    title: "Talent Development",
    description: "Nurturing emerging talents through mentorship, training, and career guidance programs.",
    image: talentDevelopmentImage,
  },
  {
    title: "Innovation & Tech Hub",
    description: "Providing resources and support for tech innovations and digital transformation.",
    image: innovationTechnologyHubImage,
  },
  {
    title: "Creative Media",
    description: "Professional video production, photography, and multimedia content creation.",
    image: creativeMediaServicesImage,
  },
  {
    title: "Branding",
    description: "Strategic brand development, marketing campaigns, and social media management.",
    image: brandingAdvertisingImage,
  },
  {
    title: "Community Empowerment",
    description: "Building stronger communities through education, resources, and collaborative initiatives.",
    image: communityDevelopmentImage,
  },
  {
    title: "Research & Incubation",
    description: "Supporting research projects and incubating technology-driven startups.",
    image: researchTechIncubationImage,
  },
];

const ProgramsServices = () => {
  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-3">
              <span className="w-8 h-0.5 bg-accent"></span> What We Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Programs & Services
            </h2>
          </div>
          <div className="hidden md:block">
            <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-colors cursor-pointer group">
              Explore All 
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-secondary border border-border flex flex-col hover:border-accent transition-colors duration-300"
            >
              <div className="relative aspect-[3/2] overflow-hidden bg-background">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-background border border-border px-3 py-1">
                   <span className="text-xs font-bold uppercase tracking-widest text-accent">Service</span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-accent mb-3">
                  {service.title}
                </h3>
                <div className="w-12 h-1 bg-border mb-4 group-hover:bg-accent transition-colors" />
                <p className="text-foreground/70 leading-relaxed font-light text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsServices;
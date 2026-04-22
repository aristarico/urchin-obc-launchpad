import {
  BookOpen,
  Users,
  Palette,
  Briefcase,
  HandHeart,
  Building2,
  Lightbulb,
  LucideIcon,
} from "lucide-react";

interface Sector {
  title: string;
  icon: LucideIcon;
}

const sectors: Sector[] = [
  {
    title: "Education",
    icon: BookOpen,
  },
  {
    title: "Capacity Building",
    icon: Users,
  },
  {
    title: "Creative Economy",
    icon: Palette,
  },
  {
    title: "Capacity Building",
    icon: Briefcase,
  },
  {
    title: "Empowerment",
    icon: HandHeart,
  },
  {
    title: "Community Based Projects",
    icon: Building2,
  },
  {
    title: "Technological Incubation and Innovation",
    icon: Lightbulb,
  },
];

const ProgramsServices = () => {
  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mb-14">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-3">
              <span className="w-8 h-0.5 bg-accent"></span> What We Offer
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our Entities
            </h2>
            <p className="mt-5 text-foreground/80 font-light text-lg leading-relaxed">
              A talent and technological innovation company harnessing technology
              for social transformation and sustainable development.
            </p>
          </div>
        </div>

        <h3 className="text-xl md:text-2xl font-semibold text-accent mb-6">
          Operating Sectors
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;
            return (
            <div
              key={`${sector.title}-${index}`}
              className="group bg-secondary border border-border p-6 flex items-center gap-4 hover:border-accent transition-colors duration-300"
            >
              <div className="w-12 h-12 shrink-0 rounded-md bg-background border border-border flex items-center justify-center group-hover:border-accent transition-colors">
                <Icon className="w-6 h-6 text-accent" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/60">
                  Sector
                </span>
                <h4 className="text-lg font-semibold text-foreground mt-1">
                  {sector.title}
                </h4>
              </div>
            </div>
          )})}
        </div>
      </div>
    </section>
  );
};

export default ProgramsServices;
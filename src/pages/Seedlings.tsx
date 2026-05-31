import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Sprout, Globe, Tractor, Droplet, Sun, Users, BookOpen, Lightbulb, ShieldCheck, HeartHandshake, ChevronRight, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

// --- 1. HERO SECTION ---
const HeroSection = () => (
  <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background border-b border-border">
    {/* Background Image & Overlays */}
    <div className="absolute inset-0 bg-background/60 z-10" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)] z-10 opacity-80" />
    <img
      src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2232&auto=format&fit=crop"
      alt="Vast green farmland at golden hour"
      className="absolute inset-0 w-full h-full object-cover opacity-70 animate-slow-zoom"
    />
    
    <div className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px w-12 bg-emerald-500" />
        <span className="text-emerald-500 uppercase tracking-[0.4em] text-xs font-bold">Foundation Urchin</span>
        <div className="h-px w-12 bg-emerald-500" />
      </div>
      
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-foreground tracking-tighter leading-tight mb-6 drop-shadow-2xl">
        Urch's Seedlings
      </h1>
      
      <p className="text-xl md:text-3xl font-light text-foreground/90 mb-4 max-w-3xl tracking-wide italic">
        "Growing Agricultural Talent, Advancing Research, Securing the Future."
      </p>
      <p className="text-sm md:text-base font-medium text-foreground/70 mb-12 max-w-2xl">
        Transforming agriculture through innovation, sustainability, and community empowerment.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="bg-emerald-600 text-white hover:bg-emerald-500 px-12 py-8 text-xs font-black uppercase tracking-[0.25em] rounded-none">
          Join the Program <ArrowRight className="ml-3 w-5 h-5" />
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-foreground hover:text-background px-12 py-8 text-xs font-black uppercase tracking-[0.25em] rounded-none bg-background/40 backdrop-blur-md">
          Explore Opportunities
        </Button>
      </div>
    </div>
  </section>
);

// --- 2. ABOUT THE PROGRAM ---
const AboutSection = () => (
  <section className="py-24 bg-background border-b border-border text-center">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 mb-8">
        <Globe className="w-8 h-8 text-emerald-500" />
      </div>
      <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-10">
        Agriculture is the backbone of our future. At Urch's Seedlings, we view agriculture as a powerful intersection of innovation, food security, and sustainability. Our program focuses on youth empowerment, cutting-edge research, and direct community impact to build resilient food systems.
      </p>
      <div className="border-l-4 border-emerald-500 pl-6 text-left max-w-3xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground italic leading-snug">
          "Agriculture is more than farming — it is innovation, food security, and environmental stewardship."
        </h3>
      </div>
    </div>
  </section>
);

// --- 3. OUR PURPOSE ---
const PurposeSection = () => {
  const purposes = [
    "Nurturing agricultural talent",
    "Supporting research",
    "Promoting food security",
    "Encouraging innovation",
    "Developing youth leadership",
    "Building climate-smart systems"
  ];

  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <span className="text-emerald-500 uppercase tracking-[0.3em] text-xs font-bold block mb-4">Core Mission</span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">Our Purpose</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {purposes.map((p, i) => (
            <div key={i} className="flex items-center gap-4 bg-background border border-border p-6 hover:border-emerald-500/50 transition-colors">
              <Sprout className="w-6 h-6 text-emerald-500 flex-shrink-0" />
              <span className="font-bold uppercase tracking-wider text-sm text-foreground">{p}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xl md:text-2xl font-black uppercase text-emerald-500 tracking-wider">
            "We are planting the seeds for a stronger agricultural future."
          </p>
        </div>
      </div>
    </section>
  );
};

// --- 4. PROGRAM AREAS ---
const ProgramAreasSection = () => {
  const areas = [
    {
      title: "Agricultural Talent Development",
      items: ["Modern farming", "Agribusiness skills", "Crop management", "Entrepreneurship"],
      icon: Users
    },
    {
      title: "Research & Innovation",
      items: ["Climate-smart farming", "Soil health", "Crop resilience", "Agri-tech"],
      icon: Lightbulb
    },
    {
      title: "Sustainability & Climate Resilience",
      items: ["Water conservation", "Soil preservation", "Eco-friendly systems"],
      icon: Sun
    },
    {
      title: "Agribusiness Empowerment",
      items: ["Market access", "Value chains", "Financial sustainability"],
      icon: Tractor
    },
    {
      title: "Community Agriculture",
      items: ["Community farms", "Youth projects", "Food security initiatives"],
      icon: HeartHandshake
    }
  ];

  return (
    <section className="py-32 bg-background border-b border-border relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs block mb-4">The Sectors</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-foreground">Program Areas</h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {areas.map((area, i) => (
            <div key={i} className="bg-secondary border border-border p-8 hover:border-emerald-500 transition-colors group relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <area.icon className="w-48 h-48 text-emerald-500" />
              </div>
              <div className="relative z-10">
                <area.icon className="w-10 h-10 text-emerald-500 mb-6" />
                <h3 className="text-2xl font-black uppercase tracking-wider text-foreground mb-6 h-16">{area.title}</h3>
                <ul className="space-y-3">
                  {area.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-foreground/70 text-sm font-bold tracking-widest uppercase">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 5. OUR APPROACH ---
const ApproachSection = () => {
  const steps = [
    { title: "Hands-On Learning", icon: Sprout },
    { title: "Research-Driven Development", icon: BookOpen },
    { title: "Innovation Support", icon: Lightbulb },
    { title: "Community Impact", icon: Globe },
  ];

  return (
    <section className="py-24 bg-secondary border-b border-border text-center">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-foreground mb-16">Our Approach</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative">
          {/* Connecting line (hidden on mobile) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-px bg-border" />
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center relative z-10">
              <div className="w-24 h-24 rounded-full bg-background border border-border flex items-center justify-center mb-6 shadow-xl">
                <step.icon className="w-10 h-10 text-emerald-500" />
              </div>
              <h3 className="font-bold uppercase tracking-wider text-sm text-foreground px-4">{step.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 6. WHO CAN JOIN ---
const WhoCanJoinSection = () => {
  const profiles = [
    "Young agricultural enthusiasts",
    "Student researchers",
    "Farmers",
    "Agripreneurs",
    "Community leaders",
    "Sustainability innovators"
  ];

  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-500 uppercase tracking-[0.3em] text-xs font-bold block mb-4">Target Audience</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-8">Who Can Join</h2>
            <div className="space-y-4">
              {profiles.map((p, i) => (
                <div key={i} className="flex items-center gap-4 bg-secondary border border-border p-4">
                  <Leaf className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="font-bold uppercase tracking-wider text-sm text-foreground">{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[400px] border border-border">
            <img 
              src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=1000&auto=format&fit=crop" 
              alt="Young African farmer in a lush green field" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 7. MEMBERSHIP REQUIREMENTS ---
const RequirementsSection = () => (
  <section className="py-24 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">Membership Requirements</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-background border border-border p-10">
          <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
            <ShieldCheck className="w-8 h-8 text-emerald-500" />
            <h3 className="text-2xl font-black uppercase tracking-wider text-foreground">Eligibility</h3>
          </div>
          <ul className="space-y-5">
            {["Interest in agriculture/sustainability", "Commitment to learning", "Passion for community impact"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground/80 font-bold tracking-wider uppercase text-sm">
                <ChevronRight className="w-5 h-5 text-emerald-500" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-background border border-border p-10">
          <div className="flex items-center gap-4 mb-8 border-b border-border pb-4">
            <BookOpen className="w-8 h-8 text-emerald-500" />
            <h3 className="text-2xl font-black uppercase tracking-wider text-foreground">Application Items</h3>
          </div>
          <ul className="space-y-5">
            {["Application form", "Statement of interest", "Background (academic/farming)", "Optional project idea"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-foreground/80 font-bold tracking-wider uppercase text-sm">
                <ChevronRight className="w-5 h-5 text-emerald-500" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// --- 8. IMPACT & VALUE ---
const ImpactSection = () => {
  const benefits = [
    { title: "Skill Development", icon: Target },
    { title: "Research Opportunities", icon: BookOpen },
    { title: "Career Pathways", icon: ArrowRight },
    { title: "Community Impact", icon: Users },
    { title: "Sustainable Innovation", icon: Lightbulb },
  ];

  return (
    <section className="py-24 bg-background border-b border-border text-center">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground mb-16">Impact & Value</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {benefits.map((b, i) => (
            <div key={i} className="flex items-center gap-4 border border-border bg-secondary px-8 py-5">
              <b.icon className="w-6 h-6 text-emerald-500" />
              <span className="font-bold uppercase tracking-widest text-sm text-foreground">{b.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};



// --- 10. VISION STATEMENT ---
const VisionSection = () => (
  <section className="py-24 bg-secondary text-center border-b border-border">
    <div className="container mx-auto px-4 max-w-4xl">
      <span className="text-emerald-500 uppercase tracking-[0.3em] text-xs font-bold block mb-6">Our Vision</span>
      <p className="text-2xl md:text-4xl font-light text-foreground leading-relaxed">
        A future where agricultural talent thrives, sustainable systems grow stronger, and communities prosper through innovation-driven agriculture.
      </p>
    </div>
  </section>
);

// --- 11. CALL TO ACTION ---
const CTASection = () => (
  <section className="py-32 bg-background text-foreground text-center relative">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-emerald-500 to-transparent" />
    <div className="container mx-auto px-4 max-w-4xl pt-12">
      <h2 className="text-5xl md:text-6xl font-black uppercase mb-12 tracking-tighter leading-tight text-foreground">
        Plant the Seeds of<br />Sustainable Change
      </h2>
      <div className="flex flex-col sm:flex-row justify-center gap-6">
        <Button size="lg" className="bg-emerald-600 text-white hover:bg-emerald-500 px-10 py-8 text-xs font-black uppercase tracking-[0.2em] rounded-none">
          Join the Program
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary px-10 py-8 text-xs font-black uppercase tracking-[0.2em] rounded-none">
          Support Agricultural Innovation
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary px-10 py-8 text-xs font-black uppercase tracking-[0.2em] rounded-none">
          Partner With Us
        </Button>
      </div>
    </div>
  </section>
);

const Seedlings = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Urch's Seedlings | Foundation Urchin";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PurposeSection />
      <ProgramAreasSection />
      <ApproachSection />
      <WhoCanJoinSection />
      <RequirementsSection />
      <ImpactSection />
      <VisionSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Seedlings;

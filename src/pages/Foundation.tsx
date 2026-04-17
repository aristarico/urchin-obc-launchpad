import { useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, ShieldCheck, Sparkles, 
  Trophy, Music, Brush, Sprout, Heart, Target, Crosshair, HandHeart, CheckCircle2, Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Images
import foundationHeroImage from "@/assets/Images/FoundationPage/foundation_hero.png";
import hiddenGemsImage from "@/assets/Images/FoundationPage/hidden_gems.png";
import laroyalSportsImage from "@/assets/Images/FoundationPage/laroyal_sports.png";
import sidlingsAgricImage from "@/assets/Images/FoundationPage/sidlings_agric.png";
import breamtune254Image from "@/assets/Images/FoundationPage/breamtune254.png";
import bramksArtImage from "@/assets/Images/FoundationPage/bramks_art.png";
import foundationUrchinSlide from "@/assets/Images/HomePage/HeroSection/slide-4.jpg";

// Shared Payment Methods List inside Dialog
const PaymentMethodsList = () => (
  <div className="space-y-4 mt-4">
    {[
      { name: "M-Pesa", desc: "Mobile Money Transfer", icon: "📱" },
      { name: "Bank Transfer", desc: "Direct Account Deposit", icon: "🏦" },
      { name: "Card Payments", desc: "Visa, Mastercard", icon: "💳" },
      { name: "Online Payments", desc: "PayPal, Stripe", icon: "🌐" }
    ].map(method => (
      <div key={method.name} className="flex items-center gap-4 p-4 rounded-xl bg-secondary border border-border hover:border-accent transition-all cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
          {method.icon}
        </div>
        <div>
          <h4 className="font-bold text-accent">{method.name}</h4>
          <p className="text-sm text-foreground/60">{method.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

// 1. Hero Section 
const HeroSection = () => (
  <section className="relative bg-background pt-20">
    <div className="relative h-[70vh] w-full lg:h-[80vh]">
      <img 
        src={foundationHeroImage} 
        alt="Talent beginning" 
        className="w-full h-full object-cover"
      />
      {/* Solid dark overlay for perfect readability (no AI-style blurs) */}
      <div className="absolute inset-0 bg-background/80" />
      
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl pt-20 lg:pt-0">
            <h2 className="text-xl md:text-2xl font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-3">
              <span className="w-12 h-0.5 bg-accent"></span>
              Foundation Urchin
            </h2>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
              Where Talent Finds <br /> 
              <span className="text-accent">Its Beginning.</span>
            </h1>
            <p className="text-xl text-foreground/80 mb-10 max-w-2xl">
              A foundation built to discover, nurture, and empower Africa's next generation through art, sports, agriculture, and innovation.
            </p>
            <div className="flex gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-lg rounded-md">
                Join the Movement
              </Button>
              <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 font-medium px-8 py-6 text-lg rounded-md">
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Structural Inspo: 3 Overlapping Boxes holding core values from the "Identity" text */}
      <div className="absolute -bottom-16 left-0 right-0 hidden lg:block z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 border border-border shadow-xl">
            <div className="bg-secondary p-8 border-t-4 border-accent flex flex-col gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-accent mb-2">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-accent">Identify</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">
                A system built to identify raw potential where doors did not exist.
              </p>
            </div>
            <div className="bg-primary p-8 border-t-4 border-accent flex flex-col gap-4">
              <div className="w-12 h-12 bg-background/20 rounded-full flex items-center justify-center text-primary-foreground mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-primary-foreground">Nurture</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                Nurturing identified talent with deep structure and fundamental discipline.
              </p>
            </div>
            <div className="bg-secondary p-8 border-t-4 border-accent flex flex-col gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center text-accent mb-2">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-accent">Guide</h3>
              <p className="text-foreground/70 text-sm leading-relaxed">
                Guiding raw potential into structured, life-changing opportunity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 2. Identity Section & Mission
const AboutFoundation = () => (
  <section className="pt-24 pb-16 lg:pt-40 lg:pb-24 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2">
          {/* A clean, robust structural image block */}
          <div className="relative p-2 bg-secondary border border-border">
            <img src={foundationUrchinSlide} alt="Foundation Urchin Activities" className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity" />
            <div className="absolute -bottom-6 -right-6 bg-background border border-accent p-6 text-center shadow-lg hidden md:block">
              <span className="block text-3xl font-bold text-accent">Talent</span>
              <span className="block text-xs font-bold text-foreground/80 mt-1 uppercase tracking-widest">Unlocked</span>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 space-y-8">
          <div>
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent"></span> Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              The social impact arm of the URCHIN'OBC ecosystem
            </h2>
          </div>
          
          <p className="text-lg text-foreground/80 leading-relaxed font-light">
            Designed to open doors where none existed. From creative arts to sports and agriculture, the foundation exists to ensure that talent is not limited by access—but unlocked through it.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                <Crosshair className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-accent">Our Mission</h4>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">
                  To provide structured platforms that transform raw talent into skill, confidence, and opportunity.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary border border-border flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-accent">Our Vision</h4>
                <p className="text-foreground/70 text-sm mt-2 leading-relaxed">
                  To build a generation of empowered African youth shaping the future through creativity, innovation, and discipline.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  </section>
);

// 3. Programs Section (Grid Cards matching structure)
const programs = [
  {
    id: "hidden-gems",
    title: "Hidden Gems",
    subtitle: "A stage for movement, rhythm, and expression.",
    description: "Hidden Gems is where dancers are discovered, trained, and refined into performers. It transforms passion into performance and raw energy into structured artistry.",
    image: hiddenGemsImage,
    icon: Sparkles
  },
  {
    id: "laroyal",
    title: "LaRoyal",
    subtitle: "Where discipline meets athletic greatness.",
    description: "LaRoyal develops young athletes through structured sports programs including football, basketball, and more—building not just players, but leaders.",
    image: laroyalSportsImage,
    icon: Trophy
  },
  {
    id: "sidlings",
    title: "Sidlings",
    subtitle: "Growing skills from the ground up.",
    description: "Sidlings introduces youth to agriculture as both a life skill and an economic opportunity—blending sustainability with innovation.",
    image: sidlingsAgricImage,
    icon: Sprout
  },
  {
    id: "breamtune254",
    title: "BreamTune254",
    subtitle: "Where sound becomes identity.",
    description: "BreamTune254 nurtures musical talent—from recording and production to artist development—giving young creators a voice and a platform.",
    image: breamtune254Image,
    icon: Music
  },
  {
    id: "bramks",
    title: "Bramks",
    subtitle: "For the gifted, the creative, the different.",
    description: "Bramks is a nurturing space for artistic and gifted individuals, helping them refine their abilities and turn creativity into purpose.",
    image: bramksArtImage,
    icon: Brush
  }
];

const ProgramsSection = () => {
  return (
    <section className="py-24 bg-background relative" id="programs">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
            A universe of opportunities
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our Core Programs
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-secondary rounded-lg overflow-hidden border border-border flex flex-col h-full group hover:border-accent transition-colors">
              <div className="relative h-60 overflow-hidden bg-background">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 left-4 bg-background/90 text-accent text-xs font-bold px-3 py-2 uppercase border border-border">
                  {program.title}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-accent mb-2 flex items-center gap-3">
                  <program.icon className="w-5 h-5" />
                  {program.title}
                </h3>
                <span className="block text-sm font-bold text-foreground/90 mb-4 pb-4 border-b border-border/50">
                  {program.subtitle}
                </span>
                <p className="text-foreground/70 text-sm mb-8 leading-relaxed flex-1">
                  {program.description}
                </p>
                
                <div className="pt-4 mt-auto">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-5 rounded-md border border-primary/50">
                        Become a Member
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md border-border bg-background">
                      <DialogHeader>
                        <DialogTitle className="text-2xl text-accent">Join {program.title}</DialogTitle>
                        <DialogDescription className="text-foreground/70">
                          Complete your registration and membership setup by selecting a payment method below.
                        </DialogDescription>
                      </DialogHeader>
                      <PaymentMethodsList />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Membership & Access & Donation
const JourneyAndSupportSection = () => (
  <section className="py-20 bg-secondary relative border-y border-border">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Membership Journey */}
        <div className="w-full lg:w-1/2">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block flex items-center gap-2">
            <span className="w-8 h-0.5 bg-accent"></span> The Journey Forward
          </span>
          <h2 className="text-4xl md:text-4xl font-bold mb-6 text-foreground">
            Membership & Access
          </h2>
          <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
            Every program within the foundation operates through a structured access model designed to ensure commitment, growth, and sustainability.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4 items-start p-6 bg-background rounded-lg border border-border">
              <div className="w-10 h-10 bg-primary/20 text-primary font-bold flex items-center justify-center rounded-sm flex-shrink-0 text-xl border border-primary/30">1</div>
              <div>
                <h4 className="text-lg font-bold text-accent">One-Time Registration</h4>
                <p className="text-foreground/70 mt-1">Participants begin their journey through a one-time registration into their chosen program.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-6 bg-background rounded-lg border border-border">
              <div className="w-10 h-10 bg-primary/20 text-primary font-bold flex items-center justify-center rounded-sm flex-shrink-0 text-xl border border-primary/30">2</div>
              <div>
                <h4 className="text-lg font-bold text-accent">Membership Plan</h4>
                <p className="text-foreground/70 mt-1">Followed by a membership plan that supports continuous development.</p>
              </div>
            </div>
          </div>
          <p className="mt-6 text-accent font-bold italic">
            "This structure ensures that every individual is not just participating—but progressing."
          </p>
        </div>

        {/* Donation Block */}
        <div className="w-full lg:w-1/2">
          <div className="bg-background rounded-lg border border-accent p-8 md:p-12 shadow-xl relative h-full flex flex-col justify-between">
            <div>
              <Heart className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-3xl font-bold text-foreground mb-4">Not Everyone Has Access.<br/><span className="text-accent">You Can Change That.</span></h3>
              <p className="text-foreground/70 mb-8 leading-relaxed">
                While many join through membership, others rely on support to access these life-changing opportunities. Your contribution helps unlock doors for talented individuals who would otherwise be left behind.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-secondary p-4 border border-border rounded-md">
                  <CheckCircle2 className="w-6 h-6 text-foreground/50 mb-2" />
                  <h4 className="font-bold text-foreground">Paid</h4>
                  <p className="text-xs text-foreground/50 mt-1">Participants</p>
                </div>
                <div className="bg-secondary p-4 border border-accent rounded-md">
                  <HandHeart className="w-6 h-6 text-accent mb-2" />
                  <h4 className="font-bold text-accent">Sponsored</h4>
                  <p className="text-xs text-foreground/70 mt-1">Participants</p>
                </div>
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg rounded-md border border-primary">
                  Support the Foundation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md border-border bg-background">
                <DialogHeader>
                  <DialogTitle className="text-2xl text-accent">Support the Foundation</DialogTitle>
                  <DialogDescription className="text-foreground/70">
                    We've made it easy and accessible for everyone to join and support the foundation.
                  </DialogDescription>
                </DialogHeader>
                <PaymentMethodsList />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 5. Closing Section
const ClosingSection = () => (
  <section className="py-24 bg-background relative text-center">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <h2 className="text-5xl md:text-6xl font-bold text-foreground leading-tight tracking-tight">
          This is more than a foundation.<br />
          <span className="text-accent">It is a starting point.</span><br />
          A system.
        </h2>
        <p className="text-2xl md:text-3xl text-foreground/80 font-light italic">
          A future being built—one talent at a time.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-lg rounded-md">
            Register Now
          </Button>
          <Button variant="outline" className="bg-secondary text-foreground hover:bg-secondary/80 border-border font-medium px-8 py-6 text-lg rounded-md">
            Join a Program
          </Button>
          <Dialog>
             <DialogTrigger asChild>
                <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 font-medium px-8 py-6 text-lg rounded-md">
                  Support the Foundation
                </Button>
             </DialogTrigger>
             <DialogContent className="sm:max-w-md border-border bg-background">
                <DialogHeader>
                  <DialogTitle className="text-2xl text-accent">Support the Foundation</DialogTitle>
                  <DialogDescription className="text-foreground/70">
                    Make a contribution securely and safely.
                  </DialogDescription>
                </DialogHeader>
                <PaymentMethodsList />
             </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  </section>
);

const Foundation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-background">
      <Navbar />
      <HeroSection />
      <AboutFoundation />
      <ProgramsSection />
      <JourneyAndSupportSection />
      <ClosingSection />
      <Footer />
    </div>
  );
};

export default Foundation;

import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, ShieldCheck, Sparkles, 
  Trophy, Music, Brush, Sprout, HandHeart, CheckCircle2, Heart, Crosshair, Target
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

// Note: Replace these imports with actual images once uploaded or use placeholders for now
import foundationHeroImage from "@/assets/Images/FoundationPage/foundation_hero.png";
import hiddenGemsImage from "@/assets/Images/FoundationPage/hidden_gems.png";
import laroyalSportsImage from "@/assets/Images/FoundationPage/laroyal_sports.png";
import sidlingsAgricImage from "@/assets/Images/FoundationPage/sidlings_agric.png";
import breamtune254Image from "@/assets/Images/FoundationPage/breamtune254.png";
import breamtune254Image from "@/assets/Images/FoundationPage/breamtune254.png";
import bramksArtImage from "@/assets/Images/FoundationPage/bramks_art.png";

// Shared Payment Methods Component for Modals
const PaymentMethodsList = () => (
  <div className="space-y-4 mt-4">
    {[
      { name: "M-Pesa", desc: "Mobile Money Transfer", icon: "📱" },
      { name: "Bank Transfer", desc: "Direct Account Deposit", icon: "🏦" },
      { name: "Card Payments", desc: "Visa, Mastercard", icon: "💳" },
      { name: "Online Payments", desc: "PayPal, Stripe", icon: "🌐" }
    ].map(method => (
      <div key={method.name} className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:border-primary/50 transition-all cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-sm border border-white/5">
          {method.icon}
        </div>
        <div>
          <h4 className="font-bold text-accent">{method.name}</h4>
          <p className="text-xs text-foreground/60">{method.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

// 1. Hero Section
const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
    {/* Background Setup */}
    <div className="absolute inset-0 bg-background" />
    <div
      className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105 animate-slow-zoom"
      style={{ backgroundImage: `url(${foundationHeroImage})` }}
    />
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
    <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />

    {/* Content */}
    <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
      <div className="max-w-3xl">
        <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-medium tracking-widest mb-6 uppercase">
          Urchin'OBC Foundation
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-tight tracking-tight">
          Where Talent<br />Finds Its <span className="text-primary italic">Beginning.</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-foreground/80 leading-relaxed font-light max-w-2xl border-l-4 border-primary pl-6">
          A foundation built to discover, nurture, and empower Africa's next generation through art, sports, agriculture, and innovation.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Button className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full transition-all duration-300 shadow-lg shadow-primary/25">
            Join the Movement
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" className="border-accent/30 text-accent hover:bg-accent/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm transition-all duration-300">
            Register Now
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// 2. Identity Section (Who We Are)
const IdentitySection = () => (
  <section className="py-20 md:py-32 bg-background relative overflow-hidden">
    {/* Decorative Elements */}
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-accent leading-tight">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-primary mt-6 mb-8 rounded-full" />
          
          <div className="space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              The <strong>URCHIN'OBC Foundation</strong> is the social impact arm of the ecosystem—designed to open doors where none existed.
            </p>
            <p>
              It is a system built to identify raw potential, nurture it with structure, and guide it into opportunity.
            </p>
            <p className="text-xl text-foreground font-medium pl-6 border-l-2 border-accent/50 italic">
              "From creative arts to sports and agriculture, the foundation exists to ensure that talent is not limited by access—but unlocked through it."
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="bg-secondary/40 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-xl">
                <Sparkles className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold text-accent mb-2">Identify</h3>
                <p className="text-sm text-foreground/70">Spotting raw potential in its purest form across communities.</p>
              </div>
              <div className="bg-secondary/40 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-xl">
                <ShieldCheck className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold text-accent mb-2">Nurture</h3>
                <p className="text-sm text-foreground/70">Providing the structure and discipline needed for sustainable growth.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-secondary/40 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-xl">
                <Target className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold text-accent mb-2">Guide</h3>
                <p className="text-sm text-foreground/70">Creating pathways that translate talent into tangible opportunities.</p>
              </div>
              <div className="bg-primary/10 backdrop-blur-md p-6 rounded-2xl border border-primary/20 shadow-xl">
                <h3 className="text-2xl font-bold text-primary italic">Unlock.</h3>
                <p className="text-sm text-primary/80 mt-2">Breaking barriers to ensure ultimate success.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 3. Mission & Vision
const MissionVision = () => (
  <section className="py-20 bg-secondary/20 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-background/60 backdrop-blur-lg p-10 lg:p-14 rounded-3xl border border-border/50 hover:border-primary/50 transition-colors group">
          <Crosshair className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-3xl font-bold text-accent mb-4">Mission</h3>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            To provide <strong className="text-foreground">structured platforms</strong> that transform raw talent into skill, confidence, and opportunity.
          </p>
        </div>
        <div className="bg-background/60 backdrop-blur-lg p-10 lg:p-14 rounded-3xl border border-border/50 hover:border-accent/50 transition-colors group">
          <Heart className="w-12 h-12 text-accent mb-6 group-hover:scale-110 transition-transform" />
          <h3 className="text-3xl font-bold text-accent mb-4">Vision</h3>
          <p className="text-xl text-foreground/80 leading-relaxed font-light">
            To build a generation of <strong className="text-foreground">empowered African youth</strong> shaping the future through creativity, innovation, and discipline.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// 4. Programs Section
const programs = [
  {
    id: "hidden-gems",
    title: "Hidden Gems",
    subtitle: "A stage for movement, rhythm, and expression.",
    description: "Hidden Gems is where dancers are discovered, trained, and refined into performers. It transforms passion into performance and raw energy into structured artistry.",
    image: hiddenGemsImage,
    icon: Sparkles,
    color: "from-purple-500/20 to-pink-500/20",
    accent: "text-pink-400"
  },
  {
    id: "laroyal",
    title: "LaRoyal",
    subtitle: "Where discipline meets athletic greatness.",
    description: "LaRoyal develops young athletes through structured sports programs including football, basketball, and more—building not just players, but leaders.",
    image: laroyalSportsImage,
    icon: Trophy,
    color: "from-blue-500/20 to-cyan-500/20",
    accent: "text-blue-400"
  },
  {
    id: "sidlings",
    title: "Sidlings",
    subtitle: "Growing skills from the ground up.",
    description: "Sidlings introduces youth to agriculture as both a life skill and an economic opportunity—blending sustainability with innovation.",
    image: sidlingsAgricImage,
    icon: Sprout,
    color: "from-green-500/20 to-emerald-500/20",
    accent: "text-green-400"
  },
  {
    id: "breamtune254",
    title: "BreamTune254",
    subtitle: "Where sound becomes identity.",
    description: "BreamTune254 nurtures musical talent—from recording and production to artist development—giving young creators a voice and a platform.",
    image: breamtune254Image,
    icon: Music,
    color: "from-orange-500/20 to-red-500/20",
    accent: "text-orange-400"
  },
  {
    id: "bramks",
    title: "Bramks",
    subtitle: "For the gifted, the creative, the different.",
    description: "Bramks is a nurturing space for artistic and gifted individuals, helping them refine their abilities and turn creativity into purpose.",
    image: bramksArtImage,
    icon: Brush,
    color: "from-yellow-500/20 to-amber-500/20",
    accent: "text-yellow-400"
  }
];

const ProgramsSection = () => {
  return (
    <section className="py-24 bg-background relative" id="programs">
      <div className="container mx-auto px-4 md:px-6 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-accent">Our Programs</h2>
        <p className="mt-4 text-xl text-foreground/70 max-w-2xl mx-auto">
          A universe of opportunities, flowing seamlessly to nurture every kind of potential.
        </p>
      </div>

      <div className="flex flex-col">
        {programs.map((program, index) => (
          <div key={program.id} className="relative min-h-[80vh] flex items-center sticky top-0 bg-background overflow-hidden border-t border-white/5">
            <div className={`absolute inset-0 bg-gradient-to-br ${program.color} opacity-30`} />
            <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}>
                
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary/50 border border-white/10 shadow-lg ${program.accent}`}>
                    <program.icon className="w-8 h-8" />
                  </div>
                  <h3 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight ${program.accent}`}>
                    {program.title}
                  </h3>
                  <p className="text-xl font-medium text-foreground italic border-l-2 pl-4 border-current">
                    {program.subtitle}
                  </p>
                  <p className="text-lg text-foreground/80 leading-relaxed font-light">
                    {program.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-6 mt-8">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-lg shadow-lg">
                          Become a Member
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md bg-background border-border/50 backdrop-blur-3xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl text-accent">Join {program.title}</DialogTitle>
                          <DialogDescription>
                            Complete your registration and membership setup by selecting a payment method below.
                          </DialogDescription>
                        </DialogHeader>
                        <PaymentMethodsList />
                      </DialogContent>
                    </Dialog>

                    <Button variant="ghost" className={`hover:bg-transparent ${program.accent} p-0 group text-lg`}>
                      Learn More <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </Button>
                  </div>
                </div>

                <div className="w-full lg:w-1/2">
                  <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 group">
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// 5. Membership & Access Section
const MembershipSection = () => (
  <section className="py-24 bg-secondary/30 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-accent mb-8">
          The Journey Forward
        </h2>
        <p className="text-xl text-foreground/80 leading-relaxed font-light mb-12">
          Every program within the foundation operates through a <strong className="text-foreground">structured access model</strong> designed to ensure commitment, growth, and sustainability.
        </p>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="bg-background rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-9xl font-bold">1</span>
            </div>
            <h3 className="text-2xl font-bold text-accent mb-4 relative z-10">Registration</h3>
            <p className="text-foreground/70 relative z-10">
              Participants begin their journey through a one-time registration into their chosen program.
            </p>
          </div>
          <div className="bg-background rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-9xl font-bold">2</span>
            </div>
            <h3 className="text-2xl font-bold text-accent mb-4 relative z-10">Membership</h3>
            <p className="text-foreground/70 relative z-10">
              Followed by a membership plan that supports continuous development and access to resources.
            </p>
          </div>
        </div>

        <p className="mt-12 text-2xl font-medium text-primary italic">
          "This structure ensures that every individual is not just participating—but progressing."
        </p>
      </div>
    </div>
  </section>
);

// 6. Donation Section & 7. Payment Methods
const SupportSection = () => (
  <section className="py-24 bg-background relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Donation Info */}
        <div>
          <span className="inline-flex items-center gap-2 text-primary font-medium tracking-widest uppercase text-sm mb-4">
            <HandHeart className="w-5 h-5" /> Support Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
            Not Everyone Has Access.<br />
            <span className="text-foreground">You Can Change That.</span>
          </h2>
          <div className="mt-8 space-y-6 text-lg text-foreground/80 font-light">
            <p>
              While many join through membership, others rely on support to access these life-changing opportunities.
            </p>
            <p>
              Your contribution helps unlock doors for talented individuals who would otherwise be left behind.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 pb-8 border-b border-white/10">
            <div>
              <h4 className="text-xl font-bold text-accent flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Paid
              </h4>
              <p className="text-sm text-foreground/60 mt-2">Self-funded participants progressing through membership.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-accent flex items-center gap-2">
                <Heart className="w-5 h-5 text-pink-500" /> Sponsored
              </h4>
              <p className="text-sm text-foreground/60 mt-2">Talent supported by generous donors like you.</p>
            </div>
          </div>
        </div>

        {/* Support Call To Action */}
        <div className="bg-secondary/50 backdrop-blur-xl p-8 md:p-14 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center text-center">
          <Heart className="w-16 h-16 text-primary mb-6 animate-pulse drop-shadow-xl" />
          <h3 className="text-3xl font-bold text-accent mb-4">Make a Contribution</h3>
          <p className="text-lg text-foreground/70 mb-10 max-w-sm">
            Your support changes lives. Choose a payment method to help us unlock doors for talented individuals.
          </p>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl rounded-full shadow-lg">
                Donate Now
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-background border-border/50 backdrop-blur-3xl">
              <DialogHeader>
                <DialogTitle className="text-2xl text-accent">Support the Foundation</DialogTitle>
                <DialogDescription>
                  We rely on your support. Select a payment method below to complete your donation safely and securely.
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

// 8. Closing Section
const ClosingSection = () => (
  <section className="py-32 bg-secondary relative overflow-hidden text-center">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-accent leading-tight tracking-tighter">
          This is more than a foundation.<br />
          <span className="text-foreground">It is a starting point.</span><br />
          <span className="text-primary">A system.</span>
        </h2>
        <p className="mt-8 text-2xl md:text-3xl text-foreground/80 font-light italic">
          A future being built—one talent at a time.
        </p>

        <div className="mt-14 flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full">
            Register Now
          </Button>
          <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-accent px-8 py-6 text-lg rounded-full backdrop-blur-sm border border-white/5">
            Join a Program
          </Button>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm">
            Support the Foundation
          </Button>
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
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <IdentitySection />
      <MissionVision />
      <ProgramsSection />
      <MembershipSection />
      <SupportSection />
      <ClosingSection />
      <Footer />
    </div>
  );
};

export default Foundation;

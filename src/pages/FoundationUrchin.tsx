import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Music, Palette, Sprout, Trophy, Sparkles, ArrowRight, CreditCard, Smartphone, Building2, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const programs = [
  {
    icon: Sparkles,
    name: "Hidden Gems",
    tagline: "A stage for movement, rhythm, and expression.",
    description:
      "Hidden Gems is where dancers are discovered, trained, and refined into performers. It transforms passion into performance and raw energy into structured artistry.",
  },
  {
    icon: Trophy,
    name: "LaRoyal",
    tagline: "Where discipline meets athletic greatness.",
    description:
      "LaRoyal develops young athletes through structured sports programs including football, basketball, and more—building not just players, but leaders.",
    link: "/foundation/la-royal",
  },
  {
    icon: Sprout,
    name: "Sidlings",
    tagline: "Growing skills from the ground up.",
    description:
      "Sidlings introduces youth to agriculture as both a life skill and an economic opportunity—blending sustainability with innovation.",
    link: "/foundation/seedlings"
  },
  {
    icon: Music,
    name: "BreamTune254",
    tagline: "Where sound becomes identity.",
    description:
      "BreamTune254 nurtures musical talent—from recording and production to artist development—giving young creators a voice and a platform.",
  },
  {
    icon: Palette,
    name: "Bramks",
    tagline: "For the gifted, the creative, the different.",
    description:
      "Bramks is a nurturing space for artistic and gifted individuals, helping them refine their abilities and turn creativity into purpose.",
  },
];

const paymentMethods = [
  { icon: Smartphone, label: "M-Pesa", note: "Fast & local" },
  { icon: Building2, label: "Bank Transfer", note: "Secure & traceable" },
  { icon: CreditCard, label: "Card Payments", note: "Visa / Mastercard" },
  { icon: Globe, label: "Online Payments", note: "Worldwide access" },
];

const FoundationUrchin = () => {
  const [activeProgram, setActiveProgram] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* 1. HERO */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/20 blur-[120px]" />

        <div className="container relative mx-auto px-6 text-center max-w-4xl">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-full border border-accent/30 text-xs uppercase tracking-[0.3em] text-accent bg-accent/5">
            Foundation Urchin
          </span>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-foreground">
            Where Talent <span className="text-accent">Finds Its Beginning.</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            A foundation built to discover, nurture, and empower Africa's next generation through art, sports, agriculture, and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 shadow-[0_0_40px_hsl(var(--accent)/0.25)]">
              Join the Movement <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-accent/40 text-foreground hover:bg-accent/10">
              Register Now
            </Button>
          </div>
        </div>
      </section>

      {/* 2. IDENTITY */}
      <section className="relative py-20 md:py-28">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Who We Are</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">A System Built For Potential</h2>
          </div>
          <div className="space-y-6 text-foreground/75 text-base md:text-lg leading-relaxed text-center">
            <p>
              The URCHIN'OBC Foundation is the social impact arm of the ecosystem—designed to open doors where none existed.
            </p>
            <p>
              It is a system built to identify raw potential, nurture it with structure, and guide it into opportunity.
            </p>
            <p>
              From creative arts to sports and agriculture, the foundation exists to ensure that talent is not limited by access—but unlocked through it.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION */}
      <section className="relative py-20 md:py-28 bg-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container relative mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="relative p-8 md:p-10 bg-card/60 border-border/40 backdrop-blur-sm overflow-hidden group hover:border-accent/40 transition-all duration-500">
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent/10 blur-3xl group-hover:bg-accent/20 transition-all duration-700" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Mission</span>
              <p className="mt-4 text-lg md:text-xl text-foreground/85 leading-relaxed">
                To provide structured platforms that transform raw talent into skill, confidence, and opportunity.
              </p>
            </Card>
            <Card className="relative p-8 md:p-10 bg-card/60 border-border/40 backdrop-blur-sm overflow-hidden group hover:border-accent/40 transition-all duration-500">
              <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-primary/20 blur-3xl group-hover:bg-primary/30 transition-all duration-700" />
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Vision</span>
              <p className="mt-4 text-lg md:text-xl text-foreground/85 leading-relaxed">
                To build a generation of empowered African youth shaping the future through creativity, innovation, and discipline.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMS */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[140px]" />
        <div className="container relative mx-auto px-6 max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Programs</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-4">A Universe of Opportunities</h2>
            <p className="text-foreground/65 max-w-2xl mx-auto">
              Each program is a doorway. A path. A beginning.
            </p>
          </div>

          <div className="space-y-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              const isEven = idx % 2 === 0;
              return (
                <Card
                  key={program.name}
                  onMouseEnter={() => setActiveProgram(idx)}
                  className={`relative p-8 md:p-12 bg-card/50 border-border/40 backdrop-blur-sm overflow-hidden group hover:border-accent/50 transition-all duration-500 ${
                    activeProgram === idx ? "border-accent/40 shadow-[0_0_60px_hsl(var(--accent)/0.1)]" : ""
                  }`}
                >
                  <div className={`absolute ${isEven ? "-top-24 -right-24" : "-bottom-24 -left-24"} w-64 h-64 rounded-full bg-accent/10 blur-[100px] group-hover:bg-accent/20 transition-all duration-700`} />
                  <div className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-start md:items-center gap-6 md:gap-10 relative`}>
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/40 to-accent/20 border border-accent/30 flex items-center justify-center shadow-[0_0_30px_hsl(var(--accent)/0.2)]">
                        <Icon className="w-9 h-9 text-accent" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{program.name}</h3>
                      <p className="text-accent text-sm md:text-base italic mb-3">{program.tagline}</p>
                      <p className="text-foreground/70 leading-relaxed text-sm md:text-base mb-4">{program.description}</p>
                      {program.link && (
                        <Link 
                          to={program.link}
                          className="inline-flex items-center text-sm font-bold uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
                        >
                          Explore More <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MEMBERSHIP & ACCESS */}
      <section className="relative py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Membership & Access</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 mb-6">A Structured Path Forward</h2>
            <p className="text-foreground/70 leading-relaxed max-w-2xl mx-auto">
              Every program within the foundation operates through a structured access model designed to ensure commitment, growth, and sustainability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="relative p-8 bg-card/60 border-border/40 hover:border-accent/40 transition-all duration-500 group">
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent font-bold">01</div>
              <h3 className="font-display text-xl font-bold mb-3 text-foreground">One-Time Registration</h3>
              <p className="text-foreground/70 leading-relaxed">
                Begin your journey by registering into your chosen program—your gateway into the foundation.
              </p>
            </Card>
            <Card className="relative p-8 bg-card/60 border-border/40 hover:border-accent/40 transition-all duration-500 group">
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent font-bold">02</div>
              <h3 className="font-display text-xl font-bold mb-3 text-foreground">Membership Plan</h3>
              <p className="text-foreground/70 leading-relaxed">
                A continuous development plan that ensures you're not just participating—but progressing.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 6. DONATION */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-background to-accent/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-accent/10 blur-[160px]" />
        <div className="container relative mx-auto px-6 max-w-3xl text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 border border-accent/30 mb-8">
            <Heart className="w-7 h-7 text-accent" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Not Everyone Has Access. <span className="text-accent">You Can Change That.</span>
          </h2>
          <p className="text-foreground/75 text-base md:text-lg leading-relaxed mb-10">
            While many join through membership, others rely on support to access these life-changing opportunities. Your contribution helps unlock doors for talented individuals who would otherwise be left behind.
          </p>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-10 shadow-[0_0_40px_hsl(var(--accent)/0.3)]">
            Support a Talent <Heart className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* 7. PAYMENT METHODS */}
      <section className="relative py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Payment Methods</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-4 mb-4">Accessible to Everyone</h2>
            <p className="text-foreground/70 max-w-xl mx-auto">
              We've made it easy and accessible for everyone to join and support the foundation.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <Card key={method.label} className="p-6 bg-card/60 border-border/40 hover:border-accent/40 transition-all duration-500 text-center group">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-foreground mb-1">{method.label}</h3>
                  <p className="text-xs text-foreground/55">{method.note}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLOSING */}
      <section className="relative py-28 md:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/10 to-background" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[140px]" />

        <div className="container relative mx-auto px-6 max-w-3xl text-center">
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
            This is more than a foundation.
          </h2>
          <div className="space-y-2 text-lg md:text-2xl text-foreground/80 mb-12 font-display">
            <p>It is a starting point.</p>
            <p>A system.</p>
            <p className="text-accent">A future being built—one talent at a time.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 shadow-[0_0_40px_hsl(var(--accent)/0.25)]">
              Register Now
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-accent/40 text-foreground hover:bg-accent/10">
              Join a Program
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 border-accent/40 text-foreground hover:bg-accent/10">
              Support the Foundation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FoundationUrchin;

import { useEffect } from "react";
import { ArrowRight, Video, Target, Globe, Flame, Award, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import heroVideo from "@/assets/Images/HiddenGemPage/heroSectionVideo.mp4";
import splitActionImg from "@/assets/Images/HiddenGem/split_action.png";
import choreoImg from "@/assets/Images/HiddenGem/choreo.png";

import talentDevImg from "@/assets/Images/HiddenGemPage/danceTalentDevelopmentImage.jpg";
import contentProdImg from "@/assets/Images/HiddenGemPage/creativeContentProduction.jpg";
import brandingImg from "@/assets/Images/HiddenGemPage/TalentBrandingandIdentity.jpg";
import collaborationImg from "@/assets/Images/HiddenGemPage/brandCollaboration.png";
import distributionImg from "@/assets/Images/HiddenGemPage/globalDistributionandVisibility.png";
// ─── HERO ─────────────────────────────────────────────────────────────────────
const HeroSection = () => (
  <section className="relative h-screen w-full flex items-center justify-center bg-background border-b border-border overflow-hidden">
    {/* Background Video with Overlay */}
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover opacity-40"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-background/60" />

    {/* Radial glow */}
    <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(ellipse_at_center,hsl(var(--accent))_0%,transparent_65%)]" />
    {/* Decorative corner lines */}
    <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-accent/30" />
    <div className="absolute top-24 right-8 w-16 h-16 border-r border-t border-accent/30" />
    <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-accent/30" />
    <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-accent/30" />

    <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
      <span className="text-accent uppercase tracking-[0.4em] text-xs font-bold mb-8 flex items-center gap-3">
        <span className="w-8 h-px bg-accent" />
        Foundation Urchin Program
        <span className="w-8 h-px bg-accent" />
      </span>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-foreground tracking-tighter leading-none mb-6">
        Hidden<br />
        <span className="text-accent">Gem</span>
      </h1>
      <p className="text-lg md:text-xl font-light text-foreground/60 mb-12 max-w-xl tracking-wide">
        Developing talent. Producing culture. Building global creative brands.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none">
          Join Hidden Gem <ArrowRight className="ml-3 w-4 h-4" />
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:border-accent hover:text-accent px-10 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none bg-transparent">
          Book Talent
        </Button>
        <Button size="lg" variant="ghost" className="text-foreground/60 hover:text-accent px-10 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none">
          Partner With Us
        </Button>
      </div>
    </div>

  </section>
);

// ─── ABOUT ────────────────────────────────────────────────────────────────────
const AboutSection = () => (
  <section className="py-28 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="grid md:grid-cols-[1.5fr_2fr] lg:grid-cols-[1fr_1.5fr] gap-12 items-center">
        <div className="relative group overflow-hidden border border-border aspect-[4/3] md:aspect-square">
          <img 
            src={splitActionImg} 
            alt="About Urch's Hidden Gem" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="space-y-6">
          <div>
            <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-4">About</span>
            <h2 className="text-4xl font-black text-foreground uppercase tracking-tight">Urch's Hidden Gem</h2>
          </div>
          <p className="text-foreground/70 text-lg leading-relaxed">
            A premier dance development program under Foundation URCHIN, dedicated to nurturing exceptional talent while producing content aligned with fast-changing markets.
          </p>
          <p className="text-foreground/70 text-lg leading-relaxed">
            We combine talent development, creative direction, content production, and brand collaboration — empowering dancers to build strong professional identities and thrive in the modern creative economy.
          </p>
          <div className="pt-4 border-t border-border">
            <p className="text-accent font-semibold italic text-xl leading-relaxed">
              "Dance is more than performance — it is culture, storytelling, branding, and influence."
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── STATS ────────────────────────────────────────────────────────────────────
const StatsSection = () => {
  const stats = [
    { value: "50+", label: "Talents Developed" },
    { value: "120+", label: "Productions" },
    { value: "30+", label: "Brand Deals" },
    { value: "5+", label: "Years Active" },
  ];
  return (
    <section className="py-16 bg-background border-b border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center py-8 px-4 text-center">
              <span className="text-4xl md:text-5xl font-black text-accent mb-2">{s.value}</span>
              <span className="text-xs uppercase tracking-widest text-foreground/50">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── WHAT WE DO ───────────────────────────────────────────────────────────────
const WhatWeDoSection = () => {
  const services = [
    {
      title: "Dance Talent Development",
      desc: "We identify raw potential and shape it into professional excellence through structured training, elite mentorship, and performance preparation.",
      bullets: ["Technical training", "Performance coaching", "Mentorship programs"],
      img: talentDevImg,
    },
    {
      title: "Creative Content Production",
      desc: "From concept to distribution — we produce high-quality, trend-setting dance content that captures attention and drives engagement.",
      bullets: ["Concept development", "Professional videography", "Trend-aligned choreography"],
      img: contentProdImg,
    },
    {
      title: "Talent Branding & Identity",
      desc: "Every dancer is a brand. We help artists craft a compelling public identity that resonates across industries.",
      bullets: ["Personal brand strategy", "Portfolio development", "Social media direction"],
      img: brandingImg,
    },
    {
      title: "Brand Collaborations",
      desc: "We connect our talent roster to leading brands for meaningful partnerships, campaigns, and commercial opportunities.",
      bullets: ["Ambassadorships", "Commercial features", "Influencer campaigns"],
      img: collaborationImg,
    },
    {
      title: "Distribution & Visibility",
      desc: "We ensure our talent's work is seen globally through strategic placement, network activation, and media partnerships.",
      bullets: ["Strategic publishing", "Media partnerships", "Network distribution"],
      img: distributionImg,
    },
  ];

  return (
    <section className="py-28 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-4">Our Programs</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground uppercase tracking-tight">What We Do</h2>
        </div>

        <div className="space-y-28">
          {services.map((s, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-14 ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Circular image */}
              <div className="flex-shrink-0">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-border group cursor-pointer">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              {/* Text */}
              <div className="flex-1 text-center md:text-left">
                <span className="text-accent/60 text-xs uppercase tracking-widest font-bold mb-3 block">
                  0{i + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight mb-4">
                  {s.title}
                </h3>
                <p className="text-foreground/60 text-lg leading-relaxed mb-7">{s.desc}</p>
                <ul className="space-y-3">
                  {s.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-center gap-3 justify-center md:justify-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-foreground/70 text-sm uppercase tracking-widest">{b}</span>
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

// ─── DANCE CATEGORIES ─────────────────────────────────────────────────────────
const DanceCategoriesSection = () => {
  const categories = [
    { name: "Hip Hop", category: "Urban Core", img: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Kizomba", category: "Partner Dynamics", img: "https://images.unsplash.com/photo-1524117074187-b27600b8d43c?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Afro-Fusion", category: "Cultural Rhythm", img: "https://images.unsplash.com/photo-1508847154043-be12a62861c1?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Contemporary", category: "Fluid Expression", img: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Dancehall", category: "High Energy", img: "https://images.unsplash.com/photo-1535525153412-5a42439a210d?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Salsa & Latin", category: "Fiery Passion", img: "https://images.unsplash.com/photo-1502514276381-1ea51dfe201c?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Breaking", category: "Acrobatic Elements", img: "https://images.unsplash.com/photo-1486591978090-58e619d37fe7?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Amapiano", category: "Street Vibes", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&h=600&q=80" },
    { name: "Commercial", category: "Industry Standard", img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=600&h=600&q=80" },
  ];

  return (
    <section className="py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-4">
          <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-wider">Dance Categories</h2>
        </div>
        <div className="w-full h-px bg-border mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16">
          {categories.map((c, i) => (
            <div key={i} className="flex flex-col items-center group cursor-pointer">
              <div className="w-36 h-36 md:w-52 md:h-52 rounded-full overflow-hidden mb-5 group-hover:opacity-80 transition-all duration-500 border border-transparent group-hover:border-accent/40">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <h3 className="text-sm md:text-base font-black text-foreground/80 uppercase tracking-widest text-center group-hover:text-accent transition-colors">
                {c.name}
              </h3>
              <p className="text-xs text-foreground/40 uppercase tracking-widest mt-1.5">{c.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── WHO CAN JOIN ─────────────────────────────────────────────────────────────
const JoinSection = () => {
  const who = ["Emerging Dancers", "Dance Crews", "Choreographers", "Creative Performers", "Young Dance Talent"];
  const traits = ["Passion", "Commitment", "Discipline", "Teamwork"];
  const apply = ["Registration Form", "Dance Profile / Audition", "Optional Video", "Availability"];

  return (
    <section className="py-28 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-4">Get Involved</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground uppercase tracking-tight">How To Join</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Who can join */}
          <div className="bg-background border border-border p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6 pb-4 border-b border-border">Who Can Join</h3>
            <ul className="space-y-4">
              {who.map((w, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span className="text-sm uppercase tracking-wider">{w}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Personal traits */}
          <div className="bg-background border border-border p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6 pb-4 border-b border-border">We Look For</h3>
            <ul className="space-y-4">
              {traits.map((t, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span className="text-sm uppercase tracking-wider">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Application needs */}
          <div className="bg-background border border-border p-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6 pb-4 border-b border-border">To Apply</h3>
            <ul className="space-y-4">
              {apply.map((a, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  <span className="text-sm uppercase tracking-wider">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── PILLARS ──────────────────────────────────────────────────────────────────
const PillarsSection = () => {
  const pillars = [
    { icon: <Target className="w-7 h-7" />, title: "Talent Development", desc: "Rigorous training & mentorship from industry professionals." },
    { icon: <Video className="w-7 h-7" />, title: "Content Production", desc: "World-class creative media that moves markets." },
    { icon: <Award className="w-7 h-7" />, title: "Brand Identity", desc: "Building personal brands that resonate globally." },
    { icon: <Globe className="w-7 h-7" />, title: "Brand Deals", desc: "Connecting talent with meaningful commercial opportunities." },
    { icon: <TrendingUp className="w-7 h-7" />, title: "Distribution", desc: "Strategic industry placement and global visibility." },
    { icon: <Flame className="w-7 h-7" />, title: "Creative Community", desc: "A network of artists growing and thriving together." },
  ];

  return (
    <section className="py-28 bg-background border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-4">Our Focus</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground uppercase tracking-tight">Six Pillars</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {pillars.map((p, i) => (
            <div key={i} className="bg-background p-10 group hover:bg-secondary transition-colors duration-300">
              <div className="text-accent mb-6 group-hover:scale-110 transition-transform duration-300">{p.icon}</div>
              <h3 className="text-base font-black text-foreground uppercase tracking-wider mb-3">{p.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── QUOTE / VISION ───────────────────────────────────────────────────────────
const VisionSection = () => (
  <section className="py-32 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 max-w-4xl text-center">
      <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-10">Our Vision</span>
      <blockquote className="text-3xl md:text-5xl font-light text-foreground leading-tight italic mb-12">
        "We don't just train dancers — we build creative brands."
      </blockquote>
      <div className="w-12 h-px bg-accent mx-auto mb-12" />
      <p className="text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
        We envision a future where talented dancers are empowered with the skills, exposure, and partnerships needed to thrive as influential artists and global creative brands.
      </p>
    </div>
  </section>
);

// ─── CTA ──────────────────────────────────────────────────────────────────────
const CTASection = () => (
  <section className="py-36 bg-background text-center relative overflow-hidden">
    {/* Background Image with Overlay */}
    <div 
      className="absolute inset-0 opacity-[0.15] bg-cover bg-center"
      style={{ backgroundImage: `url(${choreoImg})` }}
    />
    <div className="absolute inset-0 bg-background/80" />
    
    <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(ellipse_at_center,hsl(var(--accent))_0%,transparent_65%)]" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-accent/40" />
    <div className="container mx-auto px-4 max-w-3xl relative z-10">
      <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold block mb-8">Ready?</span>
      <h2 className="text-5xl md:text-7xl font-black uppercase text-foreground mb-6 tracking-tight leading-none">
        Turn Talent Into<br />Opportunity
      </h2>
      <p className="text-foreground/50 text-lg mb-14 max-w-xl mx-auto">
        Join Africa's premier dance development program and take your craft to the world stage.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-12 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none">
          Apply Now <ArrowRight className="ml-3 w-4 h-4" />
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:border-accent hover:text-accent px-12 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none bg-transparent">
          Partner With Us
        </Button>
        <Button size="lg" variant="ghost" className="text-foreground/50 hover:text-accent px-12 py-7 text-xs font-bold uppercase tracking-[0.25em] rounded-none">
          Book Talent
        </Button>
      </div>
    </div>
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-t from-transparent to-accent/40" />
  </section>
);

// ─── PAGE ─────────────────────────────────────────────────────────────────────
const HiddenGem = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Urch's Hidden Gem | Talent Development";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <WhatWeDoSection />
      <DanceCategoriesSection />
      <PillarsSection />
      <JoinSection />
      <VisionSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HiddenGem;

import { useEffect } from "react";
import { ArrowRight, Trophy, Medal, Star, MapPin, Users, Target, Shield, Camera, Award, Flag, ChevronRight, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

// Assets
import heroVideo from "@/assets/Images/LaRoyal/herosectionvideo.mp4";
import soccerPlayersImg from "@/assets/Images/LaRoyal/soccerPlayers.jpeg";
import highSchoolImg from "@/assets/Images/LaRoyal/HighschoolImage.jpg";
import boysDivImg from "@/assets/Images/LaRoyal/boysdivision.jpg";
import girlsDivImg from "@/assets/Images/LaRoyal/GirlsDivision.png";
import collegeImg from "@/assets/Images/LaRoyal/CollegeCampus.png";
import mensDivImg from "@/assets/Images/LaRoyal/MenDivision.png";
import womensDivImg from "@/assets/Images/LaRoyal/WomenDivision.png";

// --- HERO SECTION ---
const HeroSection = () => (
  <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background border-b border-border">
    {/* Background Video & Overlays */}
    <div className="absolute inset-0 bg-background/50 z-10" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)] z-10 opacity-80" />
    <video
      autoPlay
      loop
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover opacity-60"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>
    
    <div className="relative z-20 text-center px-4 max-w-6xl mx-auto flex flex-col items-center">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-px w-12 bg-accent" />
        <span className="text-accent uppercase tracking-[0.4em] text-xs font-bold">Foundation Urchin Presents</span>
        <div className="h-px w-12 bg-accent" />
      </div>
      
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-foreground tracking-tighter leading-tight mb-8 drop-shadow-2xl">
        Urchin' La Royal
      </h1>
      
      <p className="text-lg md:text-2xl font-light text-foreground/80 mb-12 max-w-2xl tracking-wide">
        Where youth talent meets elite competition on a national stage.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-12 py-8 text-xs font-black uppercase tracking-[0.25em] rounded-none">
          Register Team <ArrowRight className="ml-3 w-5 h-5" />
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-foreground hover:text-background px-12 py-8 text-xs font-black uppercase tracking-[0.25em] rounded-none bg-background/40 backdrop-blur-md">
          Tournament Details
        </Button>
      </div>
    </div>
  </section>
);

// --- STATS SECTION ---
const StatsSection = () => {
  const stats = [
    { value: "500+", label: "Youth Athletes" },
    { value: "40+", label: "Competing Teams" },
    { value: "8", label: "Regional Zones" },
    { value: "1", label: "National Title" },
  ];
  return (
    <section className="py-20 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4">
              <span className="text-5xl md:text-6xl font-black text-accent mb-2">{s.value}</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- ABOUT SECTION ---
const AboutSection = () => (
  <section className="py-32 bg-background text-foreground relative">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1 relative">
          <div className="absolute -inset-4 border border-accent/20 translate-x-4 translate-y-4" />
          <div className="relative h-[600px] bg-secondary">
            <img 
              src={soccerPlayersImg} 
              alt="Soccer players" 
              className="w-full h-full object-cover transition-all duration-1000"
            />
            <div className="absolute bottom-0 left-0 bg-accent text-accent-foreground p-8 font-black uppercase tracking-widest text-3xl max-w-[80%]">
              More than a game.
            </div>
          </div>
        </div>
        
        <div className="order-1 lg:order-2">
          <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold mb-6 block">About The Tournament</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-10 leading-[0.9]">
            The Ultimate<br />Platform
          </h2>
          <div className="space-y-6 text-foreground/70 text-lg leading-relaxed mb-10 font-light">
            <p>
              The LA ROYAL Tournament Challenge is a premier national youth competition platform. We focus on talent development, high-level exposure, and the comprehensive growth of every participating athlete.
            </p>
            <p>
              It's not just about winning the trophy; it's about showcasing raw ability, learning discipline, and getting scouted for future professional opportunities.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: "Elite Competition", icon: Trophy },
              { title: "National Recognition", icon: Star },
              { title: "Athlete Development", icon: TrendingUp },
              { title: "Scouting Exposure", icon: Target },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 bg-secondary border border-border p-4">
                <item.icon className="w-6 h-6 text-accent flex-shrink-0" />
                <span className="font-bold uppercase tracking-wider text-xs text-foreground">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- CATEGORIES (RICH CARDS) ---
const CategoriesSection = () => {
  const categories = [
    { title: "High School", img: highSchoolImg },
    { title: "Boys Division", img: boysDivImg },
    { title: "Girls Division", img: girlsDivImg },
    { title: "College / Campus", img: collegeImg },
    { title: "Men's Division", img: mensDivImg },
    { title: "Women's Division", img: womensDivImg },
  ];

  return (
    <section className="py-32 bg-secondary border-t border-border">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">Divisions</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-foreground">Competition<br />Categories</h2>
          </div>
          <p className="text-foreground/70 max-w-md text-lg">
            Multiple divisions ensuring fair competition, age-appropriate challenges, and maximum participation across all levels.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="group relative h-80 overflow-hidden cursor-pointer bg-background">
              <img 
                src={cat.img} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end border border-border group-hover:border-accent transition-colors">
                <Trophy className="w-8 h-8 text-accent mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500" />
                <h3 className="text-3xl font-black uppercase tracking-tighter text-foreground">
                  {cat.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- EVENT FORMAT (ALTERNATING) ---
const FormatSection = () => {
  return (
    <section className="py-32 bg-background border-y border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-24">
          <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">The Structure</span>
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-foreground">Event Format</h2>
        </div>

        <div className="space-y-32">
          {/* Step 1 */}
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative h-[500px]">
              <div className="absolute inset-0 bg-secondary transform -rotate-3" />
              <img src={boysDivImg} alt="Regionals" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2">
              <div className="text-accent font-black text-7xl mb-6 opacity-30">01</div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-foreground mb-6">Regional<br/>Qualifiers</h3>
              <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
                Hosted across different regions to ensure accessibility and unearth hidden talent from every corner of the country.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-border p-4 bg-secondary">
                  <MapPin className="w-6 h-6 text-accent mb-3" />
                  <span className="block text-xs font-bold uppercase tracking-widest text-foreground">Regional Rep</span>
                </div>
                <div className="border border-border p-4 bg-secondary">
                  <Users className="w-6 h-6 text-accent mb-3" />
                  <span className="block text-xs font-bold uppercase tracking-widest text-foreground">Wider Access</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-16">
            <div className="w-full md:w-1/2 relative h-[500px]">
              <div className="absolute inset-0 bg-accent/20 transform rotate-3" />
              <img src={mensDivImg} alt="Finals" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2">
              <div className="text-accent font-black text-7xl mb-6 opacity-30">02</div>
              <h3 className="text-4xl font-black uppercase tracking-tighter text-foreground mb-6">National<br/>Championship</h3>
              <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
                The ultimate showdown. Top teams from each region converge to compete for the national title in a highly scouted arena.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-border p-4 bg-secondary">
                  <Trophy className="w-6 h-6 text-accent mb-3" />
                  <span className="block text-xs font-bold uppercase tracking-widest text-foreground">Elite Prestige</span>
                </div>
                <div className="border border-border p-4 bg-secondary">
                  <Star className="w-6 h-6 text-accent mb-3" />
                  <span className="block text-xs font-bold uppercase tracking-widest text-foreground">Scouting Arena</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- ATHLETE EXPERIENCE ---
const ExperienceSection = () => {
  const experiences = [
    { icon: Flag, title: "Competitive Fixtures" },
    { icon: Users, title: "Team-Building" },
    { icon: Shield, title: "Leadership Talks" },
    { icon: Target, title: "Values Workshops" },
    { icon: Award, title: "Awards Ceremonies" },
  ];

  return (
    <section className="py-32 bg-secondary text-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full" />
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">Beyond The Pitch</span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">Athlete<br />Experience</h2>
          </div>
          <div className="max-w-md border-l-4 border-accent pl-6 py-2">
            <p className="text-xl font-bold uppercase text-foreground tracking-wider italic leading-snug">
              "More than a tournament — a complete athlete experience."
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {experiences.map((exp, i) => (
            <div key={i} className="bg-background border border-border p-8 flex flex-col items-center text-center hover:border-accent transition-colors group">
              <exp.icon className="w-12 h-12 text-foreground/50 group-hover:text-accent mb-6 transition-colors" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-foreground">{exp.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- AWARDS & EXPOSURE (SPLIT) ---
const AwardsExposureSection = () => (
  <section className="bg-background text-foreground border-y border-border">
    <div className="grid lg:grid-cols-2">
      {/* AWARDS */}
      <div className="p-12 md:p-24 border-b lg:border-b-0 lg:border-r border-border">
        <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">Trophies & Titles</span>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">Awards</h2>
        
        <div className="space-y-12">
          <div>
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
              <Trophy className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-black uppercase tracking-wider">Team Awards</h3>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {["Champions Trophy", "Runner-Up Awards", "Fair Play Award"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70 text-sm uppercase font-bold tracking-wider">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
              <Medal className="w-6 h-6 text-accent" />
              <h3 className="text-xl font-black uppercase tracking-wider">Individual Awards</h3>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {["MVP", "Top Scorer", "Best Defender", "Best Goalkeeper", "Leadership", "Sportsmanship"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/70 text-sm uppercase font-bold tracking-wider">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* EXPOSURE */}
      <div className="p-12 md:p-24 bg-secondary">
        <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">Platform Value</span>
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16">Exposure</h2>
        
        <div className="space-y-4">
          {[
            "Social Media Coverage",
            "Athlete Spotlight Features",
            "Professional Scouting Reports",
            "Recruitment Opportunities",
            "Scholarship Visibility",
            "Professional Pathway Exposure",
            "Talent Identification Hub",
            "National Media Exposure"
          ].map((benefit, i) => (
            <div key={i} className="flex items-center gap-4 bg-background border border-border p-4 hover:border-accent/50 transition-colors">
              <Camera className="w-5 h-5 text-accent flex-shrink-0" />
              <span className="font-bold uppercase tracking-widest text-xs text-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// --- POSITIONING (FEATURED) ---
const PositioningSection = () => (
  <section className="py-40 bg-accent text-accent-foreground text-center relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-multiply" />
    <div className="container mx-auto px-4 max-w-5xl relative z-10">
      <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[1.1]">
        “The LA ROYAL Tournament Challenge is more than a sports competition — it is a platform where youth experience elite competition, build lifelong connections, and grow in values while showcasing their talent on a national stage.”
      </h2>
    </div>
  </section>
);

// --- CTA SECTION ---
const CTASection = () => (
  <section className="py-32 bg-background text-foreground text-center border-b border-border relative">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-accent to-transparent" />
    <div className="container mx-auto px-4 max-w-4xl pt-12">
      <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-8">Ready For Glory?</span>
      <h2 className="text-6xl md:text-[6rem] font-black uppercase mb-12 tracking-tighter leading-none text-foreground">
        Join The<br/>Challenge
      </h2>
      <div className="flex flex-col sm:flex-row justify-center gap-6">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-14 py-8 text-xs font-black uppercase tracking-[0.2em] rounded-none">
          Register Your Team
        </Button>
        <Button size="lg" variant="outline" className="border-border text-foreground hover:bg-secondary px-14 py-8 text-xs font-black uppercase tracking-[0.2em] rounded-none">
          Contact Organizers
        </Button>
      </div>
    </div>
  </section>
);

const LaRoyal = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "LA ROYAL Tournament Challenge | Foundation Urchin";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <CategoriesSection />
      <FormatSection />
      <ExperienceSection />
      <AwardsExposureSection />
      <PositioningSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LaRoyal;

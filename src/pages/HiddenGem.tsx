import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play, ArrowRight, Flame, Trophy, Sparkles, Calendar,
  Users, Star, ChevronRight, Music2, Crown
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import hgHero from "@/assets/Images/HiddenGem/hg_hero.png";
import dancer1 from "@/assets/Images/HiddenGem/dancer_1.png";
import dancer2 from "@/assets/Images/HiddenGem/dancer_2.png";
import dancer3 from "@/assets/Images/HiddenGem/dancer_3.png";
import choreoImg from "@/assets/Images/HiddenGem/choreo.png";
import splitAction from "@/assets/Images/HiddenGem/split_action.png";
import hgStudio from "@/assets/Images/FoundationPage/hg_studio.png";
import hiddenGemsImg from "@/assets/Images/FoundationPage/hidden_gems.png";

const dancers = [
  { name: "Harimu", role: "Afro Dance", img: dancer1, perf: 24, wins: 6 },
  { name: "Yoojung", role: "Hip Hop", img: dancer2, perf: 31, wins: 9 },
  { name: "Kooyoung", role: "Contemporary", img: dancer3, perf: 18, wins: 4 },
  { name: "Lia", role: "Street", img: splitAction, perf: 27, wins: 7 },
  { name: "Tina", role: "Afro Fusion", img: dancer1, perf: 22, wins: 5 },
  { name: "Saerim", role: "House", img: dancer2, perf: 19, wins: 3 },
];

const choreographers = [
  { name: "Lia Kim", role: "Lead Choreographer", img: choreoImg },
  { name: "Ara Cho", role: "Lead Choreographer", img: dancer3 },
  { name: "Root", role: "Senior Choreographer", img: dancer1 },
];

const steps = [
  { n: "01", title: "Audition / Registration", desc: "Show us your fire. Every journey begins with a moment of bold expression." },
  { n: "02", title: "Training & Mentorship", desc: "Refine your craft with elite instructors and structured sessions." },
  { n: "03", title: "Performance & Showcases", desc: "Take the stage. Showcases, battles, and live performances." },
  { n: "04", title: "Exposure & Opportunities", desc: "Tours, collaborations, and industry doors opened wide." },
];

const events = [
  { date: "APR 28", title: "Dance Battle Night", tag: "Live", img: hgStudio },
  { date: "MAY 12", title: "Open Auditions", tag: "Casting", img: hiddenGemsImg },
  { date: "MAY 30", title: "Hidden Gem Showcase", tag: "Stage", img: splitAction },
];

const galleryImgs = [hgHero, dancer1, splitAction, dancer2, hgStudio, dancer3, choreoImg, hiddenGemsImg];

const HeroSection = () => (
  <section className="relative h-screen w-full overflow-hidden bg-background">
    <img src={hgHero} alt="Dancers in motion" className="absolute inset-0 w-full h-full object-cover scale-105 animate-zoom-out" />
    <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />

    <div className="relative z-10 h-full flex items-center">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-0.5 bg-accent"></span>
            <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold">A Foundation Urchin Program</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-foreground leading-[0.9] mb-6 tracking-tight">
            Urch's <br /><span className="text-accent">Hidden Gem</span>
          </h1>
          <p className="text-lg md:text-2xl text-foreground/80 mb-10 max-w-2xl font-light italic">
            Where raw talent becomes performance.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase tracking-wider px-8 py-6 rounded-none">
              Join the Program <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-bold uppercase tracking-wider px-8 py-6 rounded-none bg-transparent">
              Register Now
            </Button>
          </div>
        </div>
      </div>
    </div>

    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in">
      <span className="text-xs uppercase tracking-widest text-foreground/50">Scroll</span>
      <div className="w-px h-12 bg-accent/50"></div>
    </div>
  </section>
);

const IntroSection = () => (
  <section className="py-24 bg-background border-t border-border">
    <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
      <Sparkles className="w-10 h-10 text-accent mx-auto mb-6" />
      <p className="text-2xl md:text-3xl font-light text-foreground leading-relaxed mb-6">
        Urch's Hidden Gem is a talent discovery and dance development program designed to <span className="text-accent font-semibold">identify, train, and elevate</span> the next generation of performers.
      </p>
      <p className="text-lg text-foreground/60 italic">
        From street talent to stage excellence — this is where dancers are built.
      </p>
    </div>
  </section>
);

const FeaturedVideoSection = () => {
  const [active, setActive] = useState(0);
  const thumbs = [
    { title: "Stage Performance — Vol. 04", img: hgStudio },
    { title: "Battle Night Highlights", img: splitAction },
    { title: "Studio Rehearsal Cypher", img: dancer2 },
    { title: "Open Audition Reel", img: hiddenGemsImg },
  ];
  return (
    <section className="py-24 bg-secondary/30 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-accent uppercase tracking-widest text-xs font-bold">Watch the movement live</span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mt-3">Featured Performances</h2>
        </div>

        <div className="relative aspect-video w-full max-w-5xl mx-auto bg-background rounded-lg overflow-hidden border border-border group cursor-pointer">
          <img src={thumbs[active].img} alt={thumbs[active].title} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <Play className="w-8 h-8 text-accent-foreground fill-accent-foreground ml-1" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background to-transparent">
            <h3 className="text-foreground font-bold text-xl">{thumbs[active].title}</h3>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 max-w-5xl mx-auto">
          {thumbs.map((t, i) => (
            <button key={i} onClick={() => setActive(i)} className={`relative aspect-video rounded overflow-hidden border-2 transition ${active === i ? "border-accent" : "border-border hover:border-accent/50"}`}>
              <img src={t.img} alt={t.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-background/40 hover:bg-background/20 transition" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const DancersSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-bold">The Movement</span>
        <h2 className="text-5xl md:text-6xl font-black text-foreground mt-3 uppercase tracking-tight">Dancers</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14 max-w-5xl mx-auto">
        {dancers.map((d) => (
          <div key={d.name} className="group text-center cursor-pointer">
            <div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-accent transition-all duration-500">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/70 transition-all duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-accent text-xs uppercase tracking-widest font-bold mb-2">View Profile</span>
                <div className="flex gap-4 text-foreground/80 text-xs">
                  <span><Star className="w-3 h-3 inline mr-1" />{d.perf}</span>
                  <span><Trophy className="w-3 h-3 inline mr-1" />{d.wins}</span>
                </div>
              </div>
            </div>
            <h3 className="text-foreground font-bold uppercase tracking-wider text-sm group-hover:text-accent transition-colors">{d.name}</h3>
            <p className="text-foreground/50 text-xs uppercase tracking-widest mt-1">{d.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedDancerSection = () => (
  <section className="py-24 bg-secondary/30 border-y border-border relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <img src={splitAction} alt="" className="w-full h-full object-cover" />
    </div>
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-accent rounded-lg" />
          <img src={dancer2} alt="Featured Dancer" className="relative w-full aspect-[4/5] object-cover rounded-lg" />
          <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-4 py-2 text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <Crown className="w-3 h-3" /> Featured
          </div>
        </div>
        <div>
          <span className="text-accent uppercase tracking-widest text-xs font-bold">Dancer of the Week</span>
          <h2 className="text-5xl md:text-6xl font-black text-foreground mt-3 mb-2 uppercase">Yoojung</h2>
          <p className="text-foreground/60 uppercase tracking-widest text-sm mb-8">Hip Hop · 4 Years Experience</p>
          <p className="text-foreground/80 text-lg leading-relaxed mb-8">
            A spotlight on the dancers shaping the floor this week. Yoojung's command of rhythm and presence has redefined what stage energy means within the program.
          </p>
          <div className="grid grid-cols-3 gap-6 mb-8">
            {[{n: "31", l: "Performances"}, {n: "09", l: "Wins"}, {n: "04", l: "Years"}].map(s => (
              <div key={s.l} className="border-l-2 border-accent pl-4">
                <div className="text-3xl font-black text-foreground">{s.n}</div>
                <div className="text-xs uppercase tracking-widest text-foreground/50 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase tracking-wider rounded-none">
            View Full Profile <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const ChoreographersSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-bold">The Architects of Movement</span>
        <h2 className="text-5xl md:text-6xl font-black text-foreground mt-3 uppercase tracking-tight">Choreographers</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14 max-w-4xl mx-auto">
        {choreographers.map((c) => (
          <div key={c.name} className="group text-center cursor-pointer">
            <div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-accent shadow-[0_0_40px_hsl(var(--accent)/0.2)] group-hover:shadow-[0_0_60px_hsl(var(--accent)/0.4)] transition-all duration-500">
              <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <h3 className="text-accent font-black uppercase tracking-wider text-base group-hover:text-foreground transition-colors">{c.name}</h3>
            <p className="text-foreground/60 text-xs uppercase tracking-widest mt-1 flex items-center justify-center gap-1">
              <Crown className="w-3 h-3" /> {c.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProgramStructure = () => (
  <section className="py-24 bg-secondary/30 border-y border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <span className="text-accent uppercase tracking-widest text-xs font-bold">How It Works</span>
        <h2 className="text-4xl md:text-5xl font-black text-foreground mt-3">Program Structure</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {steps.map((s, i) => (
          <div key={s.n} className="bg-background border border-border p-8 hover:border-accent transition-all group relative overflow-hidden">
            <div className="text-7xl font-black text-accent/10 group-hover:text-accent/20 transition-all absolute -top-2 -right-2">{s.n}</div>
            <div className="relative">
              <div className="text-accent font-black text-sm uppercase tracking-widest mb-4">Step {i + 1}</div>
              <h3 className="text-foreground font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const RegistrationSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto bg-secondary border border-accent p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-accent" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-accent" />
        <Flame className="w-12 h-12 text-accent mx-auto mb-6" />
        <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase">Join Hidden Gem</h2>
        <p className="text-foreground/70 text-lg mb-8 max-w-2xl mx-auto">
          To join Urch's Hidden Gem, secure your spot with a <span className="text-accent font-bold">one-time registration fee</span> and a <span className="text-accent font-bold">monthly membership</span> for full training access.
        </p>
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase tracking-wider px-10 py-6 rounded-none">
          Register Now <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  </section>
);

const EventsSection = () => (
  <section className="py-24 bg-secondary/30 border-y border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span className="text-accent uppercase tracking-widest text-xs font-bold">Live & Upcoming</span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mt-3">Events & Showcases</h2>
        </div>
        <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground rounded-none w-fit bg-transparent">
          View All <ChevronRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {events.map((e) => (
          <div key={e.title} className="group relative h-96 overflow-hidden border border-border hover:border-accent transition-all cursor-pointer">
            <img src={e.img} alt={e.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute top-6 left-6 bg-accent text-accent-foreground px-3 py-2 text-xs font-black uppercase tracking-widest">
              {e.tag}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="text-accent text-xs font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                <Calendar className="w-3 h-3" /> {e.date}
              </div>
              <h3 className="text-foreground text-2xl font-black uppercase">{e.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const GallerySection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <span className="text-accent uppercase tracking-widest text-xs font-bold">Behind the Movement</span>
        <h2 className="text-4xl md:text-5xl font-black text-foreground mt-3">Gallery</h2>
      </div>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {galleryImgs.map((img, i) => (
          <div key={i} className="break-inside-avoid overflow-hidden group cursor-pointer border border-border hover:border-accent transition-all">
            <img src={img} alt={`Gallery ${i+1}`} className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${i % 3 === 0 ? "h-72" : i % 3 === 1 ? "h-96" : "h-60"}`} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="relative py-32 overflow-hidden border-t border-border">
    <img src={hgHero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
    <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
    <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
      <Music2 className="w-12 h-12 text-accent mx-auto mb-6" />
      <h2 className="text-4xl md:text-6xl font-black uppercase text-foreground mb-4 leading-tight">
        You're not just joining a program.
      </h2>
      <p className="text-3xl md:text-4xl font-light text-accent italic mb-12">
        You're stepping into a stage.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold uppercase tracking-wider px-8 py-6 rounded-none">
          Join Hidden Gem <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-bold uppercase tracking-wider px-8 py-6 rounded-none bg-transparent">
          Start Your Journey
        </Button>
      </div>
    </div>
  </section>
);

const HiddenGem = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Urch's Hidden Gem | Where Talent Becomes Performance";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <IntroSection />
      <FeaturedVideoSection />
      <DancersSection />
      <FeaturedDancerSection />
      <ChoreographersSection />
      <ProgramStructure />
      <RegistrationSection />
      <EventsSection />
      <GallerySection />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default HiddenGem;

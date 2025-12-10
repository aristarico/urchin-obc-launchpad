import { useState, useEffect, useRef } from "react";
import { ArrowRight, Lightbulb, Shield, Users, Heart, Handshake, Leaf, Eye, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Hero Banner Component
const AboutHero = () => (
  <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
    {/* Background with warm gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&h=800&fit=crop')] bg-cover bg-center opacity-20" />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
    
    {/* Warm glow accents */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-[80px]" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10 text-center pt-20">
      <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
        Who We Are
      </span>
      <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-accent leading-tight">
        About URCHIN'OBC
      </h1>
      <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80 leading-relaxed">
        A creative and innovation-driven ecosystem empowering talent and technology across Kenya and beyond.
      </p>
    </div>
  </section>
);

// Who We Are Section
const WhoWeAre = () => (
  <section className="py-16 md:py-24 bg-background relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Our Identity
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent leading-tight">
            Who We Are
          </h2>
          <p className="mt-6 text-base text-foreground/80 leading-relaxed">
            URCHIN'OBC is a talent-driven and technology-focused innovation hub registered as a private limited company by guarantee.
          </p>
          
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
              <span className="text-xs text-foreground/60">Founded</span>
              <p className="text-lg font-semibold text-accent">May 2024</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
              <span className="text-xs text-foreground/60">Founder</span>
              <p className="text-lg font-semibold text-accent">Romeo Clement</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
              <span className="text-xs text-foreground/60">CEO</span>
              <p className="text-lg font-semibold text-accent">Faith Beatrice Akinyi</p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-border/30">
              <span className="text-xs text-foreground/60">Headquarters</span>
              <p className="text-lg font-semibold text-accent">Nairobi, Kenya</p>
            </div>
          </div>
          
          <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary">
            <p className="text-sm text-foreground/60 mb-2">Operating Sectors</p>
            <p className="text-foreground/80">
              Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
            </p>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-[4/3] rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-xl shadow-2xl flex items-center justify-center">
            <span className="text-2xl font-bold text-accent">2024</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Subsidiaries Section
const subsidiaries = [
  {
    name: "The Bream Records",
    category: "Music Label",
    description: "A premier music label nurturing African musical talent and producing world-class sounds.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=400&fit=crop"
  },
  {
    name: "The Light Bender Studios",
    category: "Media & Entertainment",
    description: "Creating compelling visual stories through film, photography, and digital media production.",
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop"
  },
  {
    name: "South-West Hive",
    category: "Branding & Advertising",
    description: "Strategic branding, advertising, and social media solutions for modern businesses.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
  },
  {
    name: "Foundation URCHIN",
    category: "Charity Initiatives",
    description: "Driving community impact through charitable programs and social empowerment initiatives.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop"
  }
];

const Subsidiaries = () => (
  <section className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background opacity-50" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
          Our Companies
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent">
          Our Subsidiaries
        </h2>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {subsidiaries.map((sub, index) => (
          <div
            key={sub.name}
            className="group relative rounded-xl overflow-hidden bg-background border border-border/30 hover:border-primary/50 transition-all duration-500"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={sub.image}
                alt={sub.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <span className="text-xs font-medium uppercase tracking-wider text-primary-foreground/80">
                {sub.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-accent">{sub.name}</h3>
              <p className="mt-2 text-sm text-foreground/70 line-clamp-2">{sub.description}</p>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-xl transition-all duration-500" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Mission & Vision Section
const MissionVision = () => (
  <section className="py-16 md:py-24 bg-background relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-8 md:p-10 rounded-2xl bg-secondary/50 border border-border/30 relative overflow-hidden group hover:border-primary/50 transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-[60px] group-hover:bg-primary/30 transition-colors duration-500" />
          
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Our Purpose
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-bold text-accent">Mission</h3>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            To support creatives and innovation through education, innovation and community-driven projects that create long-lasting change.
          </p>
        </div>
        
        <div className="p-8 md:p-10 rounded-2xl bg-secondary/50 border border-border/30 relative overflow-hidden group hover:border-primary/50 transition-all duration-500">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-primary to-accent" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-[60px] group-hover:bg-accent/30 transition-colors duration-500" />
          
          <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Our Dream
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-bold text-accent">Vision</h3>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            To create a world where every talent has a platform, every idea has a chance.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// Core Values Section
const coreValues = [
  { icon: Lightbulb, name: "Innovation", description: "Embracing new ideas and creative solutions" },
  { icon: Shield, name: "Integrity", description: "Acting with honesty and transparency" },
  { icon: Users, name: "Empowerment", description: "Enabling others to reach their potential" },
  { icon: Heart, name: "Inclusivity", description: "Welcoming diverse perspectives" },
  { icon: Handshake, name: "Collaboration", description: "Working together for greater impact" },
  { icon: Leaf, name: "Sustainability", description: "Building for long-term success" },
  { icon: Eye, name: "Transparency", description: "Open communication in all we do" }
];

const CoreValues = () => (
  <section className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
          What Guides Us
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent">
          Core Values
        </h2>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coreValues.map((value, index) => (
          <div
            key={value.name}
            className="p-6 rounded-xl bg-background border border-border/30 hover:border-primary/50 transition-all duration-300 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors duration-300">
              <value.icon className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-accent">{value.name}</h3>
            <p className="mt-2 text-sm text-foreground/70">{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Impact Stats Section
const impactStats = [
  { value: 50, label: "Communities Reached", suffix: "+" },
  { value: 200, label: "Talents Trained", suffix: "+" },
  { value: 30, label: "Innovations Incubated", suffix: "+" },
  { value: 15, label: "Programs Launched", suffix: "+" }
];

const ImpactStats = () => {
  const [counts, setCounts] = useState(impactStats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          impactStats.forEach((stat, index) => {
            let start = 0;
            const end = stat.value;
            const duration = 2000;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                start = end;
                clearInterval(timer);
              }
              setCounts(prev => {
                const newCounts = [...prev];
                newCounts[index] = Math.floor(start);
                return newCounts;
              });
            }, 16);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {impactStats.map((stat, index) => (
            <div key={stat.label} className="text-center p-6 rounded-xl bg-secondary/30 border border-border/30">
              <span className="text-3xl md:text-4xl font-bold text-accent">
                {counts[index]}{stat.suffix}
              </span>
              <p className="mt-2 text-sm text-foreground/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Brand Journey Timeline
const timeline = [
  { year: "2024", title: "Company Founded", description: "URCHIN'OBC was established in Nairobi, Kenya" },
  { year: "2024", title: "Subsidiaries Launched", description: "Four subsidiary companies began operations" },
  { year: "2025", title: "Community Programs Begin", description: "Launched initiatives across multiple communities" },
  { year: "2025", title: "Innovation Hub Expansion", description: "Expanded technology incubation programs" }
];

const BrandJourney = () => (
  <section className="py-16 md:py-24 bg-secondary/30 relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
          Our Journey
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent">
          Our Story
        </h2>
      </div>
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border/50 hidden md:block" />
        
        <div className="space-y-8 md:space-y-0">
          {timeline.map((item, index) => (
            <div
              key={index}
              className={`md:flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                <div className="p-6 rounded-xl bg-background border border-border/30 hover:border-primary/50 transition-all duration-300 inline-block">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-4 h-4 text-primary-foreground/80" />
                    <span className="text-sm font-medium text-primary-foreground/80">{item.year}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-accent">{item.title}</h3>
                  <p className="mt-2 text-sm text-foreground/70">{item.description}</p>
                </div>
              </div>
              
              {/* Center dot */}
              <div className="hidden md:flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary border-4 border-background" />
              </div>
              
              <div className="md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Leadership Section
const leaders = [
  {
    name: "Romeo Clement",
    role: "Founder",
    bio: "Visionary entrepreneur dedicated to empowering African talent and driving innovation across the continent.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  {
    name: "Faith Beatrice Akinyi",
    role: "CEO",
    bio: "Strategic leader with expertise in technology, creative industries, and community development.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop"
  }
];

const Leadership = () => (
  <section className="py-16 md:py-24 bg-background relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-12">
        <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
          Meet Our Team
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-accent">
          Leadership
        </h2>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {leaders.map((leader) => (
          <div
            key={leader.name}
            className="flex flex-col items-center p-8 rounded-2xl bg-secondary/30 border border-border/30 hover:border-primary/50 transition-all duration-500 group"
          >
            <div className="relative w-32 h-32 rounded-full overflow-hidden mb-6">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 rounded-full border-2 border-primary/50" />
            </div>
            <h3 className="text-xl font-bold text-accent">{leader.name}</h3>
            <span className="text-sm text-primary-foreground/80 mt-1">{leader.role}</span>
            <p className="mt-4 text-center text-foreground/70 text-sm">{leader.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// CTA Section
const CallToAction = () => (
  <section className="py-16 md:py-24 bg-gradient-to-br from-primary/20 via-secondary to-primary/10 relative overflow-hidden">
    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-10" />
    <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
    
    <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-accent">
        Join our mission to empower talent and innovation
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-foreground/80">
        Be part of a movement that's transforming lives and building the future of Africa.
      </p>
      
      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <Button className="group bg-primary hover:bg-primary/80 text-primary-foreground px-8 py-6 text-base">
          Partner With Us
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button variant="outline" className="border-accent/50 text-accent hover:bg-accent/10 px-8 py-6 text-base">
          Explore Our Programs
        </Button>
      </div>
    </div>
  </section>
);

// Main About Page
const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AboutHero />
      <WhoWeAre />
      <Subsidiaries />
      <MissionVision />
      <CoreValues />
      <ImpactStats />
      <BrandJourney />
      <Leadership />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default About;

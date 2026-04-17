import { useState, useEffect, useRef } from "react";
import { ArrowRight, Lightbulb, Shield, Users, Heart, Handshake, Leaf, Eye, Calendar, Target, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Images
import aboutImage from "@/assets/Images/HomePage/AboutUsSection/URCHINOBCaboutimage.png";
import aboutHeroImage from "@/assets/Images/AboutUsPage/AboutUsHeroImage.jpg";
import slide1 from "@/assets/Images/HomePage/HeroSection/slide-1.jpg";
import slide2 from "@/assets/Images/HomePage/HeroSection/slide-2.jpg";
import slide3 from "@/assets/Images/HomePage/HeroSection/slide-3.jpg";
import slide4 from "@/assets/Images/HomePage/HeroSection/slide-4.jpg";
import slide5 from "@/assets/Images/HomePage/HeroSection/slide-5.jpg";
import slide6 from "@/assets/Images/HomePage/HeroSection/slide-6.jpg";

// Hero Banner Component
const AboutHero = () => (
  <section className="relative bg-background pt-20">
    <div className="relative h-[60vh] w-full lg:h-[70vh]">
      <img 
        src={aboutHeroImage} 
        alt="About URCHIN'OBC" 
        className="w-full h-full object-cover"
      />
      {/* Solid dark overlay for perfect readability (no AI-style blurs) */}
      <div className="absolute inset-0 bg-background/80" />

      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl pt-10">
            <h2 className="text-xl font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-3">
              <span className="w-12 h-0.5 bg-accent"></span>
              Who We Are
            </h2>
            <h1 className="mt-4 text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              About <span className="text-accent">URCHIN'OBC.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-foreground/80 leading-relaxed font-light border-l-4 border-primary pl-4">
              A creative and innovation-driven ecosystem empowering talent and technology across Kenya and beyond.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Who We Are Section
const WhoWeAre = () => (
  <section className="py-20 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
            <span className="w-8 h-0.5 bg-accent"></span> Our Identity
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Who We Are
          </h2>
          <p className="mt-6 text-lg text-foreground/80 leading-relaxed font-light">
            URCHIN'OBC is a talent-driven and technology-focused innovation hub registered as a private limited company by guarantee.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="p-5 bg-secondary border border-border">
              <span className="text-xs text-foreground/60 uppercase tracking-widest block mb-1">Founded</span>
              <p className="text-lg font-bold text-accent">May 2024</p>
            </div>
            <div className="p-5 bg-secondary border border-border">
              <span className="text-xs text-foreground/60 uppercase tracking-widest block mb-1">Founder / President</span>
              <p className="text-lg font-bold text-accent">Romeo Clement</p>
            </div>
            <div className="p-5 bg-secondary border border-border">
              <span className="text-xs text-foreground/60 uppercase tracking-widest block mb-1">CEO</span>
              <p className="text-lg font-bold text-accent">Faith Beatrice</p>
            </div>
            <div className="p-5 bg-secondary border border-border">
              <span className="text-xs text-foreground/60 uppercase tracking-widest block mb-1">Headquarters</span>
              <p className="text-lg font-bold text-accent">Nairobi, Kenya</p>
            </div>
          </div>

          <div className="mt-8 p-6 bg-primary border border-accent">
            <p className="text-sm text-primary-foreground/60 uppercase tracking-widest block mb-2 font-bold">Operating Sectors</p>
            <p className="text-primary-foreground leading-relaxed">
              Education, Capacity Building, Creative Economy, Empowerment, Community-Based Projects, Technological Incubations, Innovation & Research.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="relative p-2 bg-secondary border border-border">
            <img
              src={aboutImage}
              alt="Team collaboration"
              className="w-full h-auto object-cover opacity-90 transition-opacity"
            />
            <div className="absolute -bottom-6 -left-6 bg-background border border-accent p-6 text-center shadow-xl hidden md:block">
              <span className="block text-4xl font-bold text-accent">2024</span>
              <span className="block text-xs font-bold text-foreground/80 mt-1 uppercase tracking-widest">Established</span>
            </div>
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
    image: slide1
  },
  {
    name: "The Light Bender Studios",
    category: "Media & Entertainment",
    description: "Creating compelling visual stories through film, photography, and digital media production.",
    image: slide2
  },
  {
    name: "South-West Hive",
    category: "Branding & Advertising",
    description: "Strategic branding, advertising, and social media solutions for modern businesses.",
    image: slide3
  },
  {
    name: "Foundation URCHIN",
    category: "Charity Initiatives",
    description: "Driving community impact through charitable programs and social empowerment initiatives.",
    image: slide4
  },
  {
    name: "Darkling Franchise",
    category: "Merchandising & IP",
    description: "Managing brand identity, fashion collaborations, and intellectual property monetization.",
    image: slide5
  },
  {
    name: "Shades of URCHIN",
    category: "Events & Experiences",
    description: "Curating live shows, performances, and immersive cultural activations connecting audiences with talent.",
    image: slide6
  }
];

const Subsidiaries = () => (
  <section className="py-24 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
          Our Companies
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Our Subsidiaries
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {subsidiaries.map((sub, index) => (
          <div
            key={sub.name}
            className="group bg-secondary border border-border flex flex-col h-full hover:border-accent transition-colors"
          >
            <div className="relative h-56 overflow-hidden bg-background">
              <img
                src={sub.image}
                alt={sub.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute top-4 left-4 bg-background border border-border px-3 py-1 text-xs font-bold text-accent uppercase">
                {sub.category}
              </div>
            </div>
            <div className="p-8 flex flex-col flex-1">
              <h3 className="mt-1 text-2xl font-bold text-accent mb-2">{sub.name}</h3>
              <div className="w-12 h-0.5 bg-border mb-4 group-hover:bg-accent transition-colors" />
              <p className="text-foreground/70 text-sm leading-relaxed">{sub.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Mission & Vision Section
const MissionVision = () => (
  <section className="py-24 bg-secondary relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-background p-10 border-t-4 border-accent border-l border-r border-b border-border hover:border-primary/50 transition-colors group">
          <div className="w-16 h-16 bg-secondary flex items-center justify-center mb-6 text-accent">
            <Target className="w-8 h-8" />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-foreground/60 mb-2 block">
            Our Purpose
          </span>
          <h3 className="text-3xl font-bold text-foreground mb-4">Mission</h3>
          <p className="text-foreground/80 leading-relaxed font-light text-lg">
            To support creatives and innovation through education, innovation and community-driven projects that create long-lasting change.
          </p>
        </div>

        <div className="bg-primary p-10 border-t-4 border-accent border-l border-r border-b border-primary hover:border-border transition-colors group">
          <div className="w-16 h-16 bg-background/20 flex items-center justify-center mb-6 text-primary-foreground">
            <Globe className="w-8 h-8" />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-primary-foreground/60 mb-2 block">
            Our Dream
          </span>
          <h3 className="text-3xl font-bold text-primary-foreground mb-4">Vision</h3>
          <p className="text-primary-foreground/90 leading-relaxed font-light text-lg">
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
  <section className="py-24 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
          What Guides Us
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Core Values
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coreValues.map((value, index) => (
          <div
            key={value.name}
            className="p-8 bg-secondary border border-border group hover:border-accent transition-colors block"
          >
            <div className="w-14 h-14 bg-background flex items-center justify-center mb-6 border border-border">
              <value.icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
            </div>
            <h3 className="text-xl font-bold text-accent mb-2">{value.name}</h3>
            <p className="text-sm text-foreground/70 leading-relaxed">{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Impact Stats Section
const impactStats = [
  { value: 20, label: "Communities Reached", suffix: "+" },
  { value: 50, label: "Talents Trained", suffix: "+" },
  { value: 30, label: "Innovations Incubated", suffix: "+" },
  { value: 6, label: "Programs Launched", suffix: "+" }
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
    <section ref={sectionRef} className="py-16 bg-primary border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {impactStats.map((stat, index) => (
            <div key={stat.label} className="text-center p-8 bg-background/5 border border-primary-foreground/10">
              <span className="text-4xl md:text-5xl font-bold text-primary-foreground">
                {counts[index]}{stat.suffix}
              </span>
              <div className="w-8 h-1 bg-accent mx-auto mt-4 mb-3" />
              <p className="text-sm text-primary-foreground/80 font-bold uppercase tracking-wider">{stat.label}</p>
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
  <section className="py-24 bg-background relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
          Our Journey
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Our Story
        </h2>
      </div>

      <div className="max-w-4xl mx-auto relative pl-4 md:pl-0">
        {/* Timeline Line through the dots */}
        <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-px bg-border -translate-x-1/2" />
        
        <div className="space-y-12">
          {timeline.map((item, index) => (
            <div key={index} className="relative pl-12 md:pl-0 md:flex items-center gap-12 group">
              {/* Timeline Dot positioned right on the line */}
              <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-[3px] border-background z-20" />

              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12 md:ml-auto'}`}>
                <div className="p-8 bg-secondary border border-border group-hover:border-accent transition-colors block">
                  <div className={`flex items-center gap-3 mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Calendar className="w-5 h-5 text-accent" />
                    <span className="text-xl font-bold text-foreground">{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-accent mb-2">{item.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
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
    role: "Founder / President",
    bio: "Visionary entrepreneur dedicated to empowering African talent and driving innovation across the continent.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Faith Beatrice",
    role: "CEO",
    bio: "Strategic leader with expertise in technology, creative industries, and community development.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop"
  }
];

const Leadership = () => (
  <section className="py-24 bg-secondary relative border-b border-border">
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
          Meet Our Team
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
          Leadership
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {leaders.map((leader) => (
          <div
            key={leader.name}
            className="flex flex-col md:flex-row items-center p-8 bg-background border border-border hover:border-accent transition-colors group"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-none overflow-hidden flex-shrink-0 border border-border">
              <img
                src={leader.image}
                alt={leader.name}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
            </div>
            <div className="mt-6 md:mt-0 md:ml-8 text-center md:text-left">
              <h3 className="text-2xl font-bold text-accent">{leader.name}</h3>
              <span className="text-sm font-bold text-foreground/60 uppercase tracking-widest block mt-1 mb-4">{leader.role}</span>
              <p className="text-foreground/70 text-sm leading-relaxed">{leader.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// CTA Section
const CallToAction = () => (
  <section className="py-24 bg-background relative border-b border-border text-center">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-8 p-12 border-t-8 border-accent bg-secondary border-x border-b border-border">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
          Join our mission to empower <br/>
          <span className="text-accent">talent and innovation</span>
        </h2>
        <p className="text-xl text-foreground/80 font-light max-w-2xl mx-auto">
          Be part of a movement that's transforming lives and building the future of Africa.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 text-lg rounded-none border border-primary">
            Partner With Us
          </Button>
          <Button variant="outline" className="bg-background text-foreground hover:bg-accent/10 hover:text-accent border-border font-bold px-10 py-6 text-lg rounded-none">
             Explore Our Programs
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// Main About Page
const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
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

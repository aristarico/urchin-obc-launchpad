import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Lightbulb, Palette, Heart, Award, Network, TrendingUp, DollarSign, BookOpen, Target } from "lucide-react";
import heroBackground from "@/assets/Images/HomePage/HeroSection/slide-1.jpg";
import talentDevelopmentImage from "@/assets/Images/HomePage/ProgramsServicesSection/TalentDevelopmentImage.jpg";
import innovationTechnologyHubImage from "@/assets/Images/HomePage/ProgramsServicesSection/InnovationTechnologyHubImage.jpg";
import creativeMediaServicesImage from "@/assets/Images/HomePage/ProgramsServicesSection/CreativeMediaServicesImage.jpg";
import brandingAdvertisingImage from "@/assets/Images/HomePage/ProgramsServicesSection/BrandingandAdvertisisngImage.jpg";
import communityDevelopmentImage from "@/assets/Images/HomePage/ProgramsServicesSection/CommunityDevelopmentImage.jpg";
import researchTechIncubationImage from "@/assets/Images/HomePage/ProgramsServicesSection/ResearchandTechIncubationImage.jpg";
import heroSlide2 from "@/assets/Images/HomePage/HeroSection/slide-2.jpg";
import heroSlide3 from "@/assets/Images/HomePage/HeroSection/slide-3.jpg";
import heroSlide4 from "@/assets/Images/HomePage/HeroSection/slide-4.jpg";
import heroSlide5 from "@/assets/Images/HomePage/HeroSection/slide-5.jpg";

const Services = () => {
  const [activeMedia, setActiveMedia] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const programs = [
    {
      title: "Talent Development Program",
      description: "Arts, music, and creative talent training to elevate emerging artists and performers.",
      image: talentDevelopmentImage
    },
    {
      title: "Innovation & Technology Hub",
      description: "Idea incubation, tech labs, and mentorship for aspiring innovators and entrepreneurs.",
      image: innovationTechnologyHubImage
    },
    {
      title: "Creative Media & Production",
      description: "Film, photography, audio production, and design services for creative projects.",
      image: creativeMediaServicesImage
    },
    {
      title: "Branding & Advertising",
      description: "Creative campaigns, social media management, and brand identity development.",
      image: brandingAdvertisingImage
    },
    {
      title: "Community Empowerment",
      description: "Charity initiatives, mentorship programs, and youth support through Foundation URCHIN.",
      image: communityDevelopmentImage
    },
    {
      title: "Research & Tech Incubation",
      description: "R&D, prototyping, and emerging technology exploration for innovative solutions.",
      image: researchTechIncubationImage
    }
  ];

  const mediaServices = [
    { title: "Studio Recording", image: heroSlide2 },
    { title: "Video Production", image: heroSlide3 },
    { title: "Photography", image: heroSlide4 },
    { title: "Post-Production", image: heroSlide5 },
    { title: "Graphic Design", image: creativeMediaServicesImage }
  ];

  const brandingServices = [
    { icon: Target, title: "Social Media Management", description: "Strategic content creation and community engagement" },
    { icon: Palette, title: "Branding Strategy", description: "Comprehensive brand identity development" },
    { icon: TrendingUp, title: "Creative Campaigns", description: "Impactful marketing campaigns that resonate" },
    { icon: Network, title: "Digital Advertising", description: "Targeted digital marketing solutions" }
  ];

  const benefits = [
    { icon: Users, title: "Expert Mentorship", description: "Learn from industry professionals" },
    { icon: Network, title: "Networking", description: "Connect with like-minded creators" },
    { icon: Award, title: "Exposure", description: "Showcase your work globally" },
    { icon: BookOpen, title: "Skills Development", description: "Comprehensive training programs" },
    { icon: DollarSign, title: "Funding Opportunities", description: "Access to grants and investments" },
    { icon: Lightbulb, title: "Innovation Support", description: "Resources for your ideas" }
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="relative bg-background pt-20 border-b border-border">
        <div className="relative h-[60vh] w-full lg:h-[70vh]">
          <img 
            src={heroBackground} 
            alt="Services and Programs" 
            className="w-full h-full object-cover"
          />
          {/* Solid dark overlay for readability */}
          <div className="absolute inset-0 bg-background/85" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 md:px-6">
              <div className="max-w-3xl pt-10">
                <h2 className="text-xl font-bold text-accent tracking-widest uppercase mb-4 flex items-center gap-3">
                  <span className="w-12 h-0.5 bg-accent"></span>
                  What We Offer
                </h2>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                  Services & <span className="text-accent">Programs.</span>
                </h1>
                <p className="text-xl text-foreground/80 mb-10 max-w-2xl font-light border-l-4 border-primary pl-4">
                  Empowering talent, technology, creativity, and community through structured programs and world-class services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Programs Grid */}
      <section className="py-24 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
              Core Initiatives
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Our Core Programs
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div 
                key={index}
                className="group bg-secondary border border-border flex flex-col h-full hover:border-accent transition-colors"
              >
                <div className="relative h-56 overflow-hidden bg-background">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-background border border-border px-3 py-1 text-xs font-bold text-accent uppercase">
                     Program
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="mt-1 text-2xl font-bold text-accent mb-2">{program.title}</h3>
                  <div className="w-12 h-0.5 bg-border mb-4 group-hover:bg-accent transition-colors" />
                  <p className="text-foreground/70 text-sm leading-relaxed">{program.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Development & Innovation Hub */}
      <section className="py-24 bg-secondary relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Talent Development Block */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20 lg:mb-28">
            <div className="relative p-2 bg-background border border-border">
              <img 
                src={talentDevelopmentImage}
                alt="Talent Development"
                className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary border-4 border-background p-6 text-center shadow-lg hidden md:block">
                <span className="block text-2xl font-bold text-primary-foreground">Talent</span>
                <span className="block text-xs font-bold text-primary-foreground/80 mt-1 uppercase tracking-widest">Growth</span>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-accent"></span> Artist Platform
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Talent Development
              </h2>
              <p className="text-foreground/80 leading-relaxed font-light text-lg">
                Designed to train, mentor, and elevate emerging talent in music, art, media, and creative industries. Through structured workshops, one-on-one mentorship, and real-world project opportunities, we help artists and creators build sustainable careers.
              </p>
              <div className="p-6 bg-background border border-border mt-4">
                <ul className="space-y-3">
                  {["Professional music production training", "Visual arts and design workshops", "Performance coaching and stage presence", "Career development and industry networking"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80 font-medium text-sm">
                      <div className="w-2 h-2 rounded-none bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Innovation Hub Block */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6">
               <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-accent"></span> Tech Incubation
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Innovation & Tech Hub
              </h2>
              <p className="text-foreground/80 leading-relaxed font-light text-lg">
                Transform your ideas into reality at our Innovation & Technology Hub. We provide comprehensive support for innovators and entrepreneurs, from initial concept to market launch.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                {[
                  { icon: Lightbulb, title: "Idea Submission", desc: "Share innovative concepts" },
                  { icon: Target, title: "Incubation", desc: "Guided development process" },
                  { icon: Users, title: "Mentorship", desc: "Expert guidance & feedback" },
                  { icon: TrendingUp, title: "Launch", desc: "Go-to-market support" }
                ].map((item, i) => (
                  <div key={i} className="p-5 bg-background border border-border hover:border-accent transition-colors">
                    <item.icon className="w-6 h-6 text-accent mb-3" />
                    <h4 className="font-bold text-foreground text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-foreground/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative p-2 bg-background border border-border">
              <img 
                src={innovationTechnologyHubImage}
                alt="Innovation Hub"
                className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
              />
              <div className="absolute -bottom-6 -left-6 bg-accent border-4 border-background p-6 text-center shadow-lg hidden md:block">
                <span className="block text-2xl font-bold text-background">Innovate</span>
                <span className="block text-xs font-bold text-background/80 mt-1 uppercase tracking-widest">Connect</span>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Media & Creative Services Layout */}
      <section className="py-24 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
              Professional Production
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Media & Creative Services
            </h2>
          </div>
          
          <div className="relative border border-border p-2 bg-secondary">
            <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden mb-6 bg-background relative">
              <img 
                src={mediaServices[activeMedia].image}
                alt={mediaServices[activeMedia].title}
                className="w-full h-full object-cover transition-all duration-700 opacity-90"
              />
              <div className="absolute bottom-6 left-6 bg-background border border-accent p-4">
                <h3 className="text-2xl md:text-3xl font-bold text-accent uppercase tracking-wider">{mediaServices[activeMedia].title}</h3>
              </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-2">
              {mediaServices.map((service, index) => (
                <button
                  key={index}
                  onClick={() => setActiveMedia(index)}
                  className={`flex-shrink-0 bg-background border transition-all duration-300 p-1 ${
                    activeMedia === index ? "border-accent scale-100" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-24 h-16 md:w-32 md:h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Branding & Comm Empower Layout */}
      <section className="py-24 bg-secondary relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Branding Block */}
            <div className="space-y-8">
              <div>
                <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-accent"></span> Agency
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  Branding & Advertising
                </h2>
              </div>
              <p className="text-foreground/80 leading-relaxed font-light text-lg">
                Strategic solutions to elevate your brand presence and engage your target audience.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {brandingServices.map((service, index) => (
                  <div key={index} className="p-6 bg-background border-l-4 border-accent border-y border-r border-border hover:border-primary transition-colors">
                    <service.icon className="w-6 h-6 text-accent mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-xs text-foreground/60 leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Comm Empowerment Block */}
            <div className="space-y-8">
               <div>
                <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-accent"></span> Impact
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  Community Empowerment
                </h2>
              </div>
              <p className="text-foreground/80 leading-relaxed font-light text-lg">
                Through Foundation URCHIN, we drive impactful initiatives focused on youth empowerment, education access, and social development.
              </p>
              
              <div className="relative p-2 bg-background border border-border mt-8">
                <img 
                  src={communityDevelopmentImage}
                  alt="Community Empowerment"
                  className="w-full h-48 object-cover opacity-90"
                />
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-border pt-8 mt-8">
                {[
                  { value: "500+", label: "Youth Reached" },
                  { value: "15+", label: "Communities" },
                  { value: "25+", label: "Programs" }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-background border border-border">
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                    <div className="text-xs text-foreground/60 mt-1 uppercase font-bold tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-24 bg-background relative border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">
              Why Join
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Program Benefits
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-8 bg-secondary border border-border group hover:border-accent transition-colors block text-center sm:text-left"
              >
                <div className="w-14 h-14 bg-background flex items-center justify-center mb-6 border border-border mx-auto sm:mx-0">
                  <benefit.icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Layout */}
      <section className="py-24 bg-secondary relative border-b border-border text-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8 p-12 border-t-8 border-accent bg-background border-x border-b border-border">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Start your journey with <br/>
              <span className="text-accent">URCHIN'OBC today.</span>
            </h2>
            <p className="text-xl text-foreground/80 font-light max-w-2xl mx-auto">
              Whether you're a creative talent, an innovator, or a changemaker—there's a place for you here.
            </p>

            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 text-lg rounded-none border border-primary">
                Join Talent Program
              </Button>
              <Button variant="outline" className="bg-secondary text-foreground hover:bg-accent/10 hover:text-accent border-border font-bold px-10 py-6 text-lg rounded-none">
                 Submit Innovation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Users, Lightbulb, Film, Palette, Heart, Microscope, Award, Network, TrendingUp, DollarSign, BookOpen, Target } from "lucide-react";

const Services = () => {
  const [activeMedia, setActiveMedia] = useState(0);

  const programs = [
    {
      title: "Talent Development Program",
      description: "Arts, music, and creative talent training to elevate emerging artists and performers.",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600&h=400&fit=crop"
    },
    {
      title: "Innovation & Technology Hub",
      description: "Idea incubation, tech labs, and mentorship for aspiring innovators and entrepreneurs.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop"
    },
    {
      title: "Creative Media & Production",
      description: "Film, photography, audio production, and design services for creative projects.",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop"
    },
    {
      title: "Branding & Advertising",
      description: "Creative campaigns, social media management, and brand identity development.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop"
    },
    {
      title: "Community Empowerment",
      description: "Charity initiatives, mentorship programs, and youth support through Foundation URCHIN.",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop"
    },
    {
      title: "Research & Tech Incubation",
      description: "R&D, prototyping, and emerging technology exploration for innovative solutions.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop"
    }
  ];

  const mediaServices = [
    { title: "Studio Recording", image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=500&fit=crop" },
    { title: "Video Production", image: "https://images.unsplash.com/photo-1579566346927-c68383817a25?w=800&h=500&fit=crop" },
    { title: "Photography", image: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&h=500&fit=crop" },
    { title: "Post-Production", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=500&fit=crop" },
    { title: "Graphic Design", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=500&fit=crop" }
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
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Section 1 - Hero Banner */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-secondary/20" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Services & <span className="text-accent">Programs</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Empowering talent, technology, creativity, and community through structured programs and world-class services.
          </p>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Section 2 - Overview Intro */}
      <section className="py-16 md:py-20 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-accent/5 via-accent/10 to-accent/5 rounded-3xl blur-3xl" />
            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed relative">
              URCHIN'OBC provides transformative opportunities across <span className="text-accent font-medium">talent development</span>, <span className="text-accent font-medium">technology innovation</span>, <span className="text-accent font-medium">media production</span>, <span className="text-accent font-medium">branding</span>, and <span className="text-accent font-medium">community empowerment</span>. Our structured programs and professional services are designed to nurture creativity, foster innovation, and create lasting impact across East Africa and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 - Main Programs Grid */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core <span className="text-accent">Programs</span></h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">Comprehensive programs designed to unlock potential and drive innovation</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-background border border-border/30 hover:border-accent/50 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors duration-300">{program.title}</h3>
                  <p className="text-sm text-foreground/70">{program.description}</p>
                </div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 border-2 border-accent/30 rounded-2xl" />
                  <div className="absolute -inset-1 bg-accent/5 blur-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 - Talent Development */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-transparent rounded-3xl blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&h=500&fit=crop"
                alt="Talent Development"
                className="relative rounded-2xl w-full object-cover shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Talent <span className="text-accent">Development</span> Program
              </h2>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Our Talent Development Program is designed to train, mentor, and elevate emerging talent in music, art, media, and creative industries. Through structured workshops, one-on-one mentorship, and real-world project opportunities, we help artists and creators build sustainable careers.
              </p>
              <ul className="space-y-3 mb-8">
                {["Professional music production training", "Visual arts and design workshops", "Performance coaching and stage presence", "Career development and industry networking"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground/80">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-full font-medium hover:bg-accent/90 transition-all duration-300 group">
                Join Talent Hub
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - Innovation & Tech Hub */}
      <section className="py-16 md:py-24 bg-secondary/20 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Innovation & <span className="text-accent">Tech Hub</span>
              </h2>
              <p className="text-foreground/70 mb-8 leading-relaxed">
                Transform your ideas into reality at our Innovation & Technology Hub. We provide comprehensive support for innovators and entrepreneurs, from initial concept to market launch.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Lightbulb, title: "Idea Submission", desc: "Share your innovative concepts" },
                  { icon: Target, title: "Incubation Support", desc: "Guided development process" },
                  { icon: Users, title: "Mentorship", desc: "Expert guidance and feedback" },
                  { icon: TrendingUp, title: "Startup Launching", desc: "Go-to-market support" }
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-background/50 rounded-xl border border-border/30 hover:border-accent/50 transition-all duration-300">
                    <item.icon className="w-8 h-8 text-accent mb-3" />
                    <h4 className="font-semibold mb-1">{item.title}</h4>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="absolute -inset-4 bg-gradient-to-l from-accent/20 to-transparent rounded-3xl blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&h=500&fit=crop"
                alt="Innovation Hub"
                className="relative rounded-2xl w-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 - Media & Creative Services */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Media & <span className="text-accent">Creative Services</span></h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">Professional production services for all your creative needs</p>
          </div>
          
          <div className="relative">
            <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden mb-6">
              <img 
                src={mediaServices[activeMedia].image}
                alt={mediaServices[activeMedia].title}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl md:text-3xl font-bold">{mediaServices[activeMedia].title}</h3>
              </div>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-4">
              {mediaServices.map((service, index) => (
                <button
                  key={index}
                  onClick={() => setActiveMedia(index)}
                  className={`flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeMedia === index ? "border-accent scale-105" : "border-transparent opacity-60 hover:opacity-100"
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

      {/* Section 7 - Branding & Advertising */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Branding & <span className="text-accent">Advertising</span></h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">Strategic solutions to elevate your brand presence</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandingServices.map((service, index) => (
              <div 
                key={index}
                className="p-6 bg-background rounded-2xl border border-border/30 hover:border-accent/50 transition-all duration-300 group text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-foreground/60">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 - Community Empowerment */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-6">
                <Heart className="w-4 h-4 text-accent" />
                <span className="text-sm text-accent font-medium">Foundation URCHIN</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Community <span className="text-accent">Empowerment</span>
              </h2>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Through Foundation URCHIN, we drive impactful community initiatives focused on youth empowerment, education access, and social development. Our programs create pathways for underserved communities to access opportunities in technology, arts, and entrepreneurship.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "500+", label: "Youth Reached" },
                  { value: "15+", label: "Communities" },
                  { value: "25+", label: "Programs" }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-secondary/30 rounded-xl">
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                    <div className="text-sm text-foreground/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 to-transparent rounded-3xl blur-2xl" />
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&h=500&fit=crop"
                alt="Community Empowerment"
                className="relative rounded-2xl w-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 - Program Benefits */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Program <span className="text-accent">Benefits</span></h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">What you gain when you join our ecosystem</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-6 bg-background rounded-2xl border border-border/30 hover:border-accent/50 transition-all duration-300 group"
              >
                <benefit.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-foreground/60">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 - Call to Action */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-background to-accent/10" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&h=600&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }} />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Start your journey with <span className="text-accent">URCHIN'OBC</span> today
          </h2>
          <p className="text-lg text-foreground/70 mb-10 max-w-2xl mx-auto">
            Whether you're a creative talent, an innovator, or a changemaker—there's a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#" className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-accent-foreground rounded-full font-medium hover:bg-accent/90 transition-all duration-300 group">
              Join Talent Program
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#" className="inline-flex items-center gap-2 px-8 py-4 border border-accent/50 text-foreground rounded-full font-medium hover:bg-accent/10 transition-all duration-300">
              Submit Your Innovation
            </a>
          </div>
        </div>
      </section>

      {/* Section 11 - Footer */}
      <Footer />
    </div>
  );
};

export default Services;

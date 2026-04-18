import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Play, Video, Mic, Radio, Megaphone, Smartphone, Star, TrendingUp, Target, 
  Users, MessageSquare, Briefcase, Share2, ArrowRight, Activity, Image as ImageIcon
} from "lucide-react";

// Section 1: Hero
const HeroSection = () => (
  <section className="relative min-h-[85vh] flex items-center justify-center bg-zinc-950 overflow-hidden pt-20 border-b border-zinc-800">
    <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-black to-zinc-950" />
    <div 
      className="absolute inset-0 opacity-30"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=1920&q=80&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'grayscale(100%)',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/50" />
    
    <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
      <div className="inline-block px-4 py-2 mb-6 border border-zinc-700 bg-black/50 backdrop-blur-sm">
        <span className="text-zinc-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Live / Digital Media Engine
        </span>
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight uppercase leading-none">
        Where African Culture<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
          Meets the Digital World.
        </span>
      </h1>
      <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-10 font-light">
        South West Hive is the social engine of URCHIN'OBC—amplifying creators, brands, and stories through powerful digital content and media distribution.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button className="bg-white text-black hover:bg-zinc-200 font-bold px-8 py-6 rounded-none uppercase tracking-widest">
          Watch Content
        </Button>
        <Button variant="outline" className="bg-transparent border-zinc-700 text-white hover:bg-zinc-800 font-bold px-8 py-6 rounded-none uppercase tracking-widest">
          Work With Us
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-6 rounded-none uppercase tracking-widest flex items-center gap-2 border-none">
          <Radio className="w-5 h-5" /> Go Live
        </Button>
      </div>
    </div>
  </section>
);

// Section 2: Identity
const IdentitySection = () => (
  <section className="py-24 bg-zinc-950 border-b border-zinc-800 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto border-l-4 border-purple-500 pl-8 py-4">
        <p className="text-2xl md:text-3xl text-zinc-300 leading-relaxed font-light">
          South West Hive is a <span className="font-bold text-white">digital media and content distribution</span> platform designed to amplify African voices, trends, and talent.
          It connects creators, audiences, and brands through high-impact content across platforms like TikTok, YouTube, Instagram, and more—turning creativity into reach, influence, and opportunity.
        </p>
      </div>
    </div>
  </section>
);

// Section 3: Core Services
const CoreServicesSection = () => {
  const services = [
    { icon: Megaphone, title: "Digital Branding", items: ["Brand identity development", "Social media positioning", "Content strategy"] },
    { icon: Target, title: "Advertising & Campaigns", items: ["Paid ad campaigns", "Product promotions", "Influencer collaborations"] },
    { icon: Video, title: "Content Creation", items: ["Short-form content (TikTok, Reels)", "YouTube videos", "Creative storytelling"] },
    { icon: Smartphone, title: "Social Media Management", items: ["Account growth", "Audience engagement", "Content scheduling"] },
    { icon: Share2, title: "Content Distribution", items: ["Multi-platform publishing", "Trend amplification", "Audience targeting"] },
  ];

  return (
    <section className="py-24 bg-black border-b border-zinc-800 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-16">
          <span className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2">
            <span className="w-8 h-0.5 bg-zinc-700"></span> What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
            Media & Marketing Engine
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-zinc-900/50 border border-zinc-800 p-8 hover:border-purple-500 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-purple-500 to-pink-500 group-hover:h-full transition-all duration-500"></div>
              <service.icon className="w-8 h-8 text-purple-400 mb-6" />
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-4">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-zinc-400 text-sm">
                    <div className="w-1.5 h-1.5 bg-zinc-700 mt-1.5 shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Section 4: Featured Content
const FeaturedContentSection = () => (
  <section className="py-24 bg-zinc-950 border-b border-zinc-800 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <span className="text-zinc-500 font-bold tracking-wider uppercase text-sm mb-2 block">
           The Feed
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
          Trending Content
        </h2>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* TikTok Style */}
        <div className="lg:col-span-1 space-y-6">
          <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest border-b border-zinc-800 pb-4">
            <Smartphone className="text-pink-500 w-5 h-5" /> Shorts & Reels
          </div>
          <div className="h-[500px] bg-zinc-900 border border-zinc-800 relative overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80" alt="Short Form" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black via-transparent to-transparent">
               <span className="text-white font-bold text-lg">Behind The Scenes @ The Studio</span>
               <span className="text-zinc-400 text-sm mt-1">100K Views • 2hrs ago</span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/10 backdrop-blur flex items-center justify-center cursor-pointer hover:bg-white/20 transition">
              <Play className="w-6 h-6 text-white ml-1" />
            </div>
          </div>
        </div>

        {/* YouTube Highlights */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest border-b border-zinc-800 pb-4">
            <Video className="text-red-500 w-5 h-5" /> Long Form & Shows
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 group cursor-pointer">
                <div className="aspect-video relative overflow-hidden bg-black">
                  <img src={i === 1 ? "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80" : "https://images.unsplash.com/photo-1478147424096-e1704aa8c9e5?w=800&q=80"} alt="Video Thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 text-xs font-bold text-white">12:45</div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-red-600 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-4">
                   <h4 className="text-white font-bold mb-1 line-clamp-2">The Creative Process: Inside the minds of Africa's fastest growing creators</h4>
                   <p className="text-zinc-500 text-xs">South West Hive • 250K Views</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Gallery Row */}
          <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest border-b border-zinc-800 pb-4 mt-8 pt-4">
            <ImageIcon className="text-purple-500 w-5 h-5" /> Campaign Visuals
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={`img-${i}`} className="aspect-square bg-zinc-900 border border-zinc-800 overflow-hidden">
                <img src={`https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80&sig=${i}`} alt="Gallery" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 5: Live Media
const LiveMediaSection = () => (
  <section className="py-24 bg-black border-b border-zinc-800 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="mb-16">
        <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2 flex items-center gap-2 animate-pulse">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span> On Air Now
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
          Live Media
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Live Podcast */}
        <div className="bg-zinc-900 border border-zinc-800 p-8 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-2 py-1 uppercase tracking-widest flex items-center gap-2">
             <Activity className="w-3 h-3" /> Live
          </div>
          <div className="w-32 h-32 rounded-full border-4 border-zinc-800 bg-black flex items-center justify-center mb-6 mt-8 relative">
             <Mic className="w-12 h-12 text-zinc-400" />
             {/* Audio waves visualizer fake */}
             <div className="absolute -inset-4 border border-zinc-700 rounded-full animate-ping opacity-20"></div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">The Culture Shift Podcast</h3>
          <p className="text-zinc-400 mb-8 max-w-sm">Discussing the impact of digital media on African artistry with special guests.</p>
          <Button className="bg-white text-black hover:bg-zinc-200 font-bold w-full rounded-none uppercase tracking-widest py-6">
             Tune In Now
          </Button>
        </div>

        {/* Live Radio */}
        <div className="bg-zinc-900 border border-zinc-800 p-8 flex flex-col relative overflow-hidden justify-between">
          <div>
            <div className="flex justify-between items-center mb-10 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <Radio className="text-purple-500 w-6 h-6" />
                <span className="text-white font-bold uppercase tracking-widest text-xl">Hive Radio</span>
              </div>
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest animate-pulse">24/7 Stream</span>
            </div>
            
            <div className="mb-4">
               <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1 block">Now Playing</span>
               <h3 className="text-2xl md:text-3xl font-bold text-white">Afrobeats Top 50 Global Mix</h3>
               <p className="text-zinc-400 mt-2">DJ Chronic • Live Set</p>
            </div>
          </div>
          
          <div className="mt-8 bg-black border border-zinc-800 p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform">
                <Play className="w-5 h-5 ml-1" />
              </button>
              <div className="flex gap-1 h-6 items-end">
                 {[1,2,3,4,5,6,7,8,9,10].map(i => (
                    <div key={i} className="w-1.5 bg-purple-500 animate-[pulse_1s_ease-in-out_infinite]" style={{height: `${Math.random() * 100}%`, animationDelay: `${i*0.1}s`}}></div>
                 ))}
              </div>
            </div>
            <div className="text-zinc-500 font-mono text-sm">LIVE</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Section 6 & 7: Creator & Brands Ecosystem 
const EcosystemSection = () => (
  <section className="py-24 bg-zinc-950 border-b border-zinc-800 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Creator Block */}
        <div className="border border-zinc-800 bg-black p-10 md:p-14 relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors"></div>
          <Users className="w-10 h-10 text-purple-400 mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight mb-4">
            Built for Creators.<br/>Powered by Culture.
          </h2>
          <p className="text-zinc-400 mb-8 max-w-md">
            Creator onboarding, collaboration opportunities, content exposure, and comprehensive growth support to turn your creativity into a career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-6 rounded-none uppercase tracking-widest border-none">
              Join as Creator
            </Button>
            <Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-900 font-bold px-8 py-6 rounded-none uppercase tracking-widest">
              Collaborate
            </Button>
          </div>
        </div>

        {/* Brands Block */}
        <div className="border border-zinc-800 bg-black p-10 md:p-14 relative group">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl group-hover:bg-pink-500/20 transition-colors"></div>
          <Briefcase className="w-10 h-10 text-pink-400 mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight mb-4">
            Connect Your Brand<br/>to Culture.
          </h2>
          <p className="text-zinc-400 mb-8 max-w-md">
            Leverage our platform for brand campaigns, influencer marketing, and unparalleled digital reach in exactly the markets that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-8 py-6 rounded-none uppercase tracking-widest border-none">
              Advertise With Us
            </Button>
            <Button variant="outline" className="border-zinc-700 text-white hover:bg-zinc-900 font-bold px-8 py-6 rounded-none uppercase tracking-widest">
              Start Campaign
            </Button>
          </div>
        </div>

      </div>
    </div>
  </section>
);

// Section 8: Impact & Reach
const ImpactSection = () => (
  <section className="py-24 bg-black border-b border-zinc-800">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Views Generated", value: "50M+" },
          { label: "Active Creators", value: "250+" },
          { label: "Campaigns Delivered", value: "120+" },
          { label: "Audience Reach", value: "5M+" }
        ].map((stat, i) => (
          <div key={i} className="bg-zinc-950 border border-zinc-800 p-8 text-center hover:border-zinc-700 transition-colors">
            <div className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-500 mb-2">
              {stat.value}
            </div>
            <div className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Section 9: Services Access / Pricing
const PricingSection = () => (
  <section className="py-24 bg-zinc-950 border-b border-zinc-800">
    <div className="container mx-auto px-4 md:px-6">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">
          Capabilities
        </h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Tailored packages to elevate your digital presence and content engine.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { title: "Social Management", desc: "Full-stack account handling, growth strategy, and daily community engagement.", icon: MessageSquare },
          { title: "Ad Campaigns", desc: "Targeted media buying, ad creative testing, and ROI-driven distribution.", icon: TrendingUp },
          { title: "Content Production", desc: "Premium shoots, rapid-fire editing, and platform-specific format delivery.", icon: Video }
        ].map((plan, i) => (
          <div key={i} className="border border-zinc-800 bg-black p-8 flex flex-col justify-between">
            <div>
              <plan.icon className="w-8 h-8 text-zinc-600 mb-6" />
              <h3 className="text-2xl font-bold text-white uppercase tracking-wide mb-4">{plan.title}</h3>
              <p className="text-zinc-400 text-sm mb-8">{plan.desc}</p>
            </div>
            <Button variant="outline" className="w-full border-zinc-700 text-white hover:bg-zinc-900 rounded-none uppercase tracking-widest">
              Inquire
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Section 10 & 11: Contact & Strong Exit
const ExitSection = () => (
  <section className="py-24 md:py-32 bg-black border-b border-zinc-800 relative text-center flex items-center justify-center min-h-[60vh] overflow-hidden">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </div>
    
    <div className="container relative z-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white uppercase tracking-tight mb-8 leading-tight">
          This is not just content.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-red-500">This is culture in motion.</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-zinc-400 mb-12 font-light">
          South West Hive is where ideas become influence—and influence becomes impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-black hover:bg-zinc-200 font-bold px-10 py-8 text-lg rounded-none uppercase tracking-widest">
            Start Creating
          </Button>
          <Button variant="outline" className="border-zinc-700 bg-black text-white hover:bg-zinc-900 font-bold px-10 py-8 text-lg rounded-none uppercase tracking-widest">
            Book Consultation
          </Button>
        </div>
      </div>
    </div>
  </section>
);


const SouthWestHive = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <HeroSection />
      <IdentitySection />
      <CoreServicesSection />
      <FeaturedContentSection />
      <LiveMediaSection />
      <EcosystemSection />
      <ImpactSection />
      <PricingSection />
      <ExitSection />
      <Footer />
    </div>
  );
};

export default SouthWestHive;

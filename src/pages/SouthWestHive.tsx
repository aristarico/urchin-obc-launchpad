import { useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Play, Radio, Mic, Video, Users, TrendingUp, Megaphone, 
  Share2, Camera, Award, ArrowRight, BarChart3, Zap,
  Headphones, Globe, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 1. Hero Section
const HeroSection = () => (
  <section className="relative min-h-screen bg-[#050014] overflow-hidden flex items-center pt-20">
    {/* Animated Gradient Background Placeholder */}
    <div className="absolute inset-0 z-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[120px] animate-pulse delay-700"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050014]/60 via-[#050014]/80 to-[#050014]"></div>
    </div>

    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 font-medium text-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
          </span>
          The Social Engine of URCHIN'OBC
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
          Where African Culture Meets the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Digital World.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
          Amplifying creators, brands, and stories through powerful digital content and media distribution. Welcome to the hype.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-8 py-6 text-lg rounded-full border-0 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all">
            <Play className="mr-2 h-5 w-5" /> Watch Content
          </Button>
          <Button variant="outline" className="border-purple-500/50 text-white hover:bg-purple-500/10 font-bold px-8 py-6 text-lg rounded-full backdrop-blur-md bg-white/5">
            Work With Us
          </Button>
          <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300 font-bold px-8 py-6 text-lg rounded-full backdrop-blur-md bg-white/5">
            <Radio className="mr-2 h-5 w-5 animate-pulse" /> Go Live
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// 2. What South West Hive Is
const WhatIsSection = () => (
  <section className="py-24 bg-[#050014] relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-5xl mx-auto rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 md:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full mix-blend-screen filter blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              A digital media & <br/>
              <span className="text-purple-400">content platform.</span>
            </h2>
          </div>
          <div className="md:w-2/3 space-y-6">
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              South West Hive is designed to amplify African voices, trends, and talent. We connect creators, audiences, and brands through high-impact content across TikTok, YouTube, Instagram, and more.
            </p>
            <p className="text-xl text-purple-200 font-medium">
              Turning creativity into reach, influence, and opportunity.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 3. Core Services
const services = [
  {
    icon: Sparkles,
    title: "Digital Branding",
    desc: "Brand identity development, social media positioning, and comprehensive content strategy.",
    color: "from-pink-500 to-purple-600"
  },
  {
    icon: Megaphone,
    title: "Advertising & Campaigns",
    desc: "Paid ad campaigns, product promotions, and high-ROI influencer collaborations.",
    color: "from-purple-500 to-indigo-600"
  },
  {
    icon: Video,
    title: "Content Creation",
    desc: "Short-form content (TikTok, Reels), YouTube videos, and creative storytelling.",
    color: "from-blue-500 to-cyan-600"
  },
  {
    icon: TrendingUp,
    title: "Social Media Management",
    desc: "Account growth, audience engagement, and strategic content scheduling.",
    color: "from-emerald-500 to-teal-600"
  },
  {
    icon: Share2,
    title: "Content Distribution",
    desc: "Multi-platform publishing, trend amplification, and precise audience targeting.",
    color: "from-orange-500 to-red-600"
  }
];

const ServicesSection = () => (
  <section className="py-24 bg-gradient-to-b from-[#050014] to-[#0a061e] relative border-t border-white/5">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <h2 className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-3">Core Services</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">The Media & Marketing Engine</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {services.map((service, idx) => (
          <div key={idx} className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(124,58,237,0.1)]">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-0.5 mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
              <div className="w-full h-full bg-[#0a061e] rounded-[10px] flex items-center justify-center">
                <service.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <h4 className="text-2xl font-bold text-white mb-3">{service.title}</h4>
            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 4. Featured Content Section
const FeaturedContentSection = () => (
  <section className="py-24 bg-[#0a061e] relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-8 gap-6">
        <div>
          <h2 className="text-purple-400 font-bold tracking-wider uppercase text-sm mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Trending Now
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">The Main Attraction</h3>
        </div>
        <Button variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-500/20 rounded-full">
          View All Content <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* TikTok Style Scrollable (Left Col) */}
        <div className="lg:col-span-4 space-y-6">
          <h4 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-yellow-400" /> Short-Form Hits
          </h4>
          <div className="flex gap-4 overflow-x-auto pb-4 lg:flex-col lg:overflow-visible lg:pb-0 snap-x">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative min-w-[200px] h-[350px] rounded-2xl overflow-hidden bg-gray-900 border border-white/10 group snap-center flex-shrink-0 cursor-pointer">
                <img src={`https://images.unsplash.com/photo-161` + i + `6469829581-73993eb86b02?q=80&w=600&auto=format&fit=crop`} alt="TikTok Style" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <Play className="w-8 h-8 text-white/80 mb-2 group-hover:text-white group-hover:scale-110 transition-all" />
                  <p className="text-sm text-white font-medium line-clamp-2">Inside the Hive: Episode {i}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* YouTube & Gallery (Right Col) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div>
            <h4 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <YoutubeIcon className="w-5 h-5 text-red-500" /> YouTube Highlights
            </h4>
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video border border-white/10 group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1598555239556-9121d5ff7b5a?q=80&w=1200&auto=format&fit=crop" alt="YouTube Video" className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-red-600/90 flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                <h5 className="text-2xl font-bold text-white mb-2">The Future of African Digital Culture | Documentary</h5>
                <p className="text-gray-300 text-sm">245K views • 2 days ago</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-purple-400" /> Campaign Visuals
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-800 border border-white/5 relative group cursor-pointer">
                   <img src={`https://images.unsplash.com/photo-15` + i + `8555239556-9121d5ff7b5a?q=80&w=400&auto=format&fit=crop`} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Helper icon component
const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
     <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

// 5. Live Media Section
const LiveMediaSection = () => (
  <section className="py-24 relative overflow-hidden bg-[#0A0014]">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-[#0A0014] to-[#0A0014]"></div>
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="text-center mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 font-bold tracking-wider uppercase text-sm mb-4 border border-red-500/20">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span> Live Broadcast
        </span>
        <h2 className="text-4xl md:text-5xl font-bold text-white">Always Active. Always Alive.</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Live Podcast Streaming */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-red-500/30 transition-colors group">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Mic className="w-6 h-6 text-purple-400" /> Live Podcast
            </h3>
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-widest flex items-center gap-2">
              <Radio className="w-3 h-3 animate-pulse" /> Live Now
            </span>
          </div>
          <div className="relative aspect-video rounded-xl bg-black overflow-hidden mb-6 border border-white/5 group-hover:border-purple-500/30 transition-colors">
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=800&auto=format&fit=crop" alt="Podcast" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button className="rounded-full w-14 h-14 bg-purple-600 hover:bg-purple-700 flex items-center justify-center text-white border-none shadow-[0_0_20px_rgba(147,51,234,0.5)]">
                <Play className="w-6 h-6 ml-1" />
              </Button>
            </div>
          </div>
          <h4 className="text-xl font-bold text-white mb-1">The Culture Drop Weekly</h4>
          <p className="text-gray-400">Hosted by Urchin Team</p>
        </div>

        {/* Live Radio Station */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md hover:border-blue-500/30 transition-colors flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Headphones className="w-6 h-6 text-blue-400" /> Hive Radio 24/7
            </h3>
            <div className="flex items-end gap-1 h-6">
              {[1, 2, 3, 4, 5].map((bar) => (
                <div key={bar} className="w-1.5 bg-blue-500 rounded-t-sm" style={{ height: `${Math.random() * 100}%`, animation: `pulse 1s infinite alternate ${bar * 0.2}s` }}></div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center py-8">
            <div className="w-32 h-32 rounded-full border-4 border-white/10 flex items-center justify-center mb-6 relative overflow-hidden bg-black/50">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 animate-spin-slow opacity-20"></div>
              <Radio className="w-12 h-12 text-white relative z-10" />
            </div>
            <h4 className="text-2xl font-bold text-white text-center mb-2">Afrobeats x Amapiano Mix</h4>
            <p className="text-blue-400 font-medium">DJ K-Start • Playing Now</p>
          </div>
          
          <div className="mt-auto">
            <div className="flex gap-4">
              <Button className="flex-1 bg-white hover:bg-gray-200 text-black font-bold h-12 rounded-xl">
                Tune In
              </Button>
              <Button variant="outline" className="h-12 w-12 rounded-xl border-white/20 text-white hover:bg-white/10 bg-white/5">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 6 & 7. Creators + Brands Sections
const EcosystemSection = () => (
  <section className="py-24 bg-gradient-to-t from-[#050014] to-[#0a061e] border-t border-white/5">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Creators */}
        <div className="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-purple-900/40 to-black border border-purple-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1516280440502-86981cf3c88e?q=80&w=800&auto=format&fit=crop')] opacity-10 bg-cover mix-blend-screen group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <Users className="w-12 h-12 text-purple-400 mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Built for <br/> <span className="text-purple-400">Creators.</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-md">
              Powered by culture. We provide onboarding, collaboration opportunities, content exposure, and comprehensive growth support to turn your passion into a profession.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full font-bold">
                Join as a Creator
              </Button>
              <Button variant="outline" className="border-purple-500/30 text-white hover:bg-purple-500/10 rounded-full">
                Collaborate With Us
              </Button>
            </div>
          </div>
        </div>

        {/* Brands */}
        <div className="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-blue-900/40 to-black border border-blue-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=800&auto=format&fit=crop')] opacity-10 bg-cover mix-blend-screen group-hover:scale-110 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <Globe className="w-12 h-12 text-blue-400 mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Connect to <br/> <span className="text-blue-400">Culture.</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-md">
              Tap into authentic audiences. We offer brand campaigns, influencer marketing, and massive digital reach to ensure your message resonates where it matters most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold">
                Advertise With Us
              </Button>
              <Button variant="outline" className="border-blue-500/30 text-white hover:bg-blue-500/10 rounded-full">
                Start a Campaign
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 8. Impact / Reach Section
const ImpactSection = () => (
  <section className="py-20 bg-[#050014] relative border-b border-white/5">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { title: "Monthly Views", value: "10M+", icon: Award, color: "text-purple-400" },
          { title: "Active Creators", value: "500+", icon: Users, color: "text-blue-400" },
          { title: "Campaigns Delivered", value: "250+", icon: Megaphone, color: "text-pink-400" },
          { title: "Audience Reach", value: "Global", icon: BoxGlobe, color: "text-emerald-400" },
        ].map((stat, idx) => (
          <div key={idx} className="text-center group p-6 rounded-2xl hover:bg-white/5 transition-colors">
            <div className="w-16 h-16 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10 group-hover:scale-110 transition-transform">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <h3 className={`text-4xl md:text-5xl font-extrabold mb-2 ${stat.color}`}>{stat.value}</h3>
            <p className="text-sm uppercase tracking-widest text-gray-400 font-medium">{stat.title}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Helper Icon
const BoxGlobe = ({ className }: { className?: string }) => <Globe className={className} />;

// 11. Final Section
const FinalSection = () => (
  <section className="py-32 bg-[#050014] relative overflow-hidden text-center">
    <div className="absolute inset-0 flex items-center justify-center opacity-30">
      <div className="w-[800px] h-[800px] bg-gradient-to-r from-purple-800 to-blue-800 rounded-full mix-blend-screen filter blur-[150px]"></div>
    </div>
    
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="max-w-4xl mx-auto space-y-10">
        <div>
          <h2 className="text-4xl md:text-7xl font-extrabold text-white leading-tight mb-4">
            This is not just content.
          </h2>
          <h2 className="text-4xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 leading-tight">
            This is culture in motion.
          </h2>
        </div>
        
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto italic">
          South West Hive is where ideas become influence—and influence becomes impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button className="bg-white hover:bg-gray-200 text-black font-bold px-10 py-7 text-lg rounded-full">
            Start Creating
          </Button>
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold px-10 py-7 text-lg rounded-full backdrop-blur-md bg-white/5">
            Work With Us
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
    <div className="min-h-screen font-sans bg-[#050014] text-white selection:bg-purple-500/30">
      <Navbar />
      <main>
        <HeroSection />
        <WhatIsSection />
        <ServicesSection />
        <FeaturedContentSection />
        <LiveMediaSection />
        <EcosystemSection />
        <ImpactSection />
        <FinalSection />
      </main>
      <Footer />
    </div>
  );
};

export default SouthWestHive;

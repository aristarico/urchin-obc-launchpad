import { Play, Radio, Video, Users, TrendingUp, MonitorPlay, Mic2, Globe, Activity, Sparkles, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contentItems = [
  "https://images.unsplash.com/photo-1621600411688-4be93cd68504?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516280440503-6c68021c4323?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1543269664-7eef42226a21?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop"
];

const SouthWestHive = () => {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-fuchsia-500/30">
      <Navbar />
      
      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/90 to-zinc-950 z-10" />
          <div 
            className="h-full w-full bg-cover bg-center animate-pulse-slow opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540039155732-61129b0a72ad?q=80&w=2000&auto=format&fit=crop')" }}
          />
        </div>
        
        <div className="container relative z-20 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">Live & Active</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500">
            Where African Culture <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-500 to-fuchsia-500">Meets the Digital World.</span>
          </h1>
          
          <p className="max-w-2xl text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed font-light">
            South West Hive is the social engine of URCHIN'OBC—amplifying creators, brands, and stories through powerful digital content and media distribution.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-zinc-200 rounded-full font-bold transition-all flex items-center justify-center gap-2">
              <Play fill="currentColor" className="w-4 h-4" /> Watch Content
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold backdrop-blur-md transition-all border border-white/10">
              Work With Us
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full font-bold transition-all shadow-[0_0_30px_-5px_rgba(192,38,211,0.5)] flex items-center justify-center gap-2">
              <Radio className="w-4 h-4 animate-pulse" /> Go Live
            </button>
          </div>
        </div>
      </section>

      {/* 2. What South West Hive Is */}
      <section className="py-24 bg-zinc-950/50 relative border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">The Social Engine</h2>
            <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light">
              South West Hive is a digital media and content distribution platform designed to amplify African voices, trends, and talent. It connects creators, audiences, and brands through high-impact content across platforms like TikTok, YouTube, Instagram, and more—<span className="text-white font-medium">turning creativity into reach, influence, and opportunity.</span>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Services */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Media + Marketing <br/><span className="text-fuchsia-500">Engine</span></h2>
              <p className="text-zinc-400 max-w-xl text-lg font-light">We build identities, run campaigns, and distribute content that dominates the digital landscape.</p>
            </div>
            <button className="hidden md:flex px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-medium transition-all items-center gap-2">
              View Pricing <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: "Digital Branding", items: ["Brand identity development", "Social media positioning", "Content strategy"] },
              { icon: TrendingUp, title: "Advertising & Campaigns", items: ["Paid ad campaigns", "Product promotions", "Influencer collaborations"] },
              { icon: Video, title: "Content Creation", items: ["Short-form content (TikTok)", "YouTube storytelling", "Campaign Visuals"] },
              { icon: Activity, title: "Media Management", items: ["Account growth", "Audience engagement", "Content scheduling"] }
            ].map((service, idx) => (
              <div key={idx} className="group p-8 rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-fuchsia-500/30 transition-all">
                <service.icon className="w-10 h-10 text-fuchsia-500 mb-6 group-hover:scale-110 group-hover:text-fuchsia-400 transition-all" />
                <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-zinc-400 flex items-center gap-2 text-sm font-light">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Content Section */}
      <section className="py-24 bg-zinc-900 border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Trending Now</h2>
            <p className="text-zinc-400 text-lg font-light">Scrolling through culture inside the Hive.</p>
          </div>
        </div>
        
        {/* Horizontal Scroll Area simulating social feed */}
        <div className="flex gap-4 px-4 md:px-6 overflow-x-auto pb-8 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden">
          {contentItems.map((imgUrl, item) => (
            <div key={item} className="snap-center shrink-0 w-[280px] h-[500px] rounded-2xl bg-zinc-800 relative overflow-hidden group cursor-pointer">
              <img src={imgUrl} alt={`Trend ${item}`} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-fuchsia-500/20 border border-fuchsia-500/50 flex items-center justify-center p-1 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${item + 10}`} alt="avatar" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <span className="text-sm font-bold">@creator_{item + 1}</span>
                </div>
                <p className="text-xs text-zinc-300 font-light line-clamp-2">Inside the process at South West Hive 🔥 Exploring new digital frontiers. #culture #hive</p>
              </div>
              <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1.5">
                <Play className="w-3 h-3 text-white" fill="currentColor" />
                <span className="text-[10px] font-bold">1.{item + 2}M</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Live Media Section */}
      <section className="py-24 relative bg-zinc-950 overflow-hidden">
        <div className="absolute -inset-[100%] absolute-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-fuchsia-900/10 via-zinc-950 to-zinc-950 z-0" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-24">
            
            <div className="w-full md:w-1/2 rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-xl shadow-2xl relative order-2 md:order-1">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fuchsia-500/20 blur-[100px] rounded-full pointer-events-none" />
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-zinc-900/50">
                <div className="flex items-center gap-3">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                  <span className="font-bold text-xs tracking-widest text-red-500 uppercase">Live Radio</span>
                </div>
                <MonitorPlay className="text-zinc-500 w-4 h-4" />
              </div>
              <div className="p-8 md:p-12 text-center aspect-square md:aspect-auto md:h-[400px] flex flex-col items-center justify-center relative">
                
                <div className="w-32 h-32 rounded-full bg-zinc-900 flex items-center justify-center mb-8 animate-[spin_12s_linear_infinite] border-4 border-zinc-800 shadow-[0_0_50px_-10px_rgba(192,38,211,0.2)]">
                  <div className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-800" />
                </div>

                <h3 className="text-2xl font-bold mb-2">The Hive Mix</h3>
                <p className="text-sm text-zinc-400 mb-8 font-light">Currently Playing: Digital Afrobeat Sessions</p>
                
                <div className="flex items-center justify-center gap-6 text-zinc-400 w-full max-w-xs mx-auto">
                  <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden"><div className="w-full h-full bg-fuchsia-500 origin-left animate-pulse" /></div>
                  <button className="w-16 h-16 shrink-0 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-xl">
                    <Play className="w-6 h-6 ml-1" fill="currentColor" />
                  </button>
                  <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden"><div className="w-full h-full bg-fuchsia-500 origin-right animate-pulse" /></div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6">Always <br/><span className="text-fuchsia-500 tracking-tighter">Alive.</span></h2>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 font-light leading-relaxed">
                Tune into the heartbeat of the culture. From 24/7 radio streams to live podcast sessions, the Hive is always buzzing with new conversations and sounds.
              </p>
              
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-5 hover:bg-white/[0.05] hover:border-violet-500/30 transition-all cursor-pointer group">
                  <div className="w-14 h-14 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Mic2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Live Podcast Streaming</h4>
                    <p className="text-sm text-zinc-400 font-light">Tuesdays & Thursdays, 8PM WAT</p>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-5 hover:bg-white/[0.05] hover:border-fuchsia-500/30 transition-all cursor-pointer group">
                  <div className="w-14 h-14 rounded-xl bg-fuchsia-500/10 text-fuchsia-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Radio className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">24/7 Radio Station</h4>
                    <p className="text-sm text-zinc-400 font-light">The music never stops.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6 & 7. Ecosystem & Partnerships */}
      <section className="py-24 relative overflow-hidden bg-zinc-900 border-y border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            <div className="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-br from-violet-950/40 to-black border border-violet-500/10 hover:border-violet-500/30 transition-all relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700">
                <Users className="w-64 h-64 text-violet-400" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10 leading-tight">Built for Creators. <br/><span className="text-violet-400">Powered by Culture.</span></h2>
              <ul className="space-y-4 mb-10 relative z-10 text-violet-100/60 font-light">
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-violet-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-violet-400" /></div> Creator onboarding</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-violet-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-violet-400" /></div> Collaboration opportunities</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-violet-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-violet-400" /></div> Content exposure & growth</li>
              </ul>
              <button className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white rounded-full font-bold transition-all relative z-10">Join as a Creator</button>
            </div>

            <div className="p-10 md:p-14 rounded-[2.5rem] bg-gradient-to-bl from-fuchsia-950/40 to-black border border-fuchsia-500/10 hover:border-fuchsia-500/30 transition-all relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-700">
                <Globe className="w-64 h-64 text-fuchsia-400" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10 leading-tight">Connect Your <br/><span className="text-fuchsia-400">Brand to Culture.</span></h2>
              <ul className="space-y-4 mb-10 relative z-10 text-fuchsia-100/60 font-light">
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-fuchsia-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-fuchsia-400" /></div> Brand integration campaigns</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-fuchsia-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-fuchsia-400" /></div> Influencer marketing alignment</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-fuchsia-500/10 flex items-center justify-center"><ArrowRight className="w-4 h-4 text-fuchsia-400" /></div> Premium digital audience reach</li>
              </ul>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full font-bold transition-all relative z-10">Advertise With Us</button>
            </div>

          </div>
        </div>
      </section>

      {/* 8. Impact / Reach Section */}
      <section className="py-20 border-b border-white/5 bg-zinc-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/5 text-center">
            <div className="p-4">
              <div className="text-4xl md:text-6xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">50K+</div>
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Views Generated</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-6xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">100+</div>
              <div className="text-xs font-bold text-violet-500 uppercase tracking-widest">Active Creators</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-6xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">50+</div>
              <div className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Campaigns</div>
            </div>
            <div className="p-4">
              <div className="text-4xl md:text-6xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">1M+</div>
              <div className="text-xs font-bold text-fuchsia-500 uppercase tracking-widest">Audience Reach</div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final Section (Strong Exit) */}
      <section className="py-32 md:py-48 relative text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-fuchsia-900/10 via-zinc-950 to-zinc-950" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight">
            This is not just content. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">This is culture in motion.</span>
          </h2>
          <p className="text-xl md:text-2xl text-zinc-400 mb-12 font-light">
            South West Hive is where ideas become influence—and influence becomes impact.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-black hover:bg-zinc-200 rounded-full font-bold transition-all text-lg flex items-center justify-center gap-2">
              Start Creating <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default SouthWestHive;

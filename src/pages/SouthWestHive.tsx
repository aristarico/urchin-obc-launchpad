import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Play, Video, Mic, Radio, Smartphone, Heart, MessageCircle, Share2
} from "lucide-react";

// 1. Hero
const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center justify-center bg-background overflow-hidden pt-20 border-b border-border">
    <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />
    <div 
      className="absolute inset-0 opacity-20 mix-blend-luminosity"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=1920&q=80&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
    
    <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-secondary/80 backdrop-blur-sm mb-6 uppercase tracking-widest text-xs font-bold text-accent">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
        LIVE DIGITAL HUB
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold text-foreground mb-6 tracking-tighter uppercase leading-none">
        Culture In<br />
        <span className="text-accent">
          Motion.
        </span>
      </h1>
      <p className="text-lg md:text-2xl text-foreground/70 max-w-2xl mx-auto mb-10 font-light border-l-4 border-accent pl-4">
        The social engine of URCHIN'OBC. Amplifying African creators, brands, and digital trends.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 rounded-none border border-primary uppercase tracking-widest">
          Scroll The Feed
        </Button>
      </div>
    </div>
  </section>
);

// 2. The Reels / Shorts Feed (TikTok Style)
const ReelsSection = () => {
  const reels = [
    { id: 1, views: "1.2M", img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&q=80" },
    { id: 2, views: "850K", img: "https://images.unsplash.com/photo-1516280440502-a7f4aa3e4456?w=600&q=80" },
    { id: 3, views: "2.4M", img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80" },
    { id: 4, views: "500K", img: "https://images.unsplash.com/photo-1596527582522-861f609b1fbf?w=600&q=80" }
  ];

  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 mb-12">
          <Smartphone className="w-8 h-8 text-accent" />
          <h2 className="text-3xl md:text-5xl font-bold text-foreground uppercase tracking-tight">Shorts & Reels</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {reels.map((reel) => (
            <div key={reel.id} className="relative aspect-[9/16] bg-background border border-border overflow-hidden group cursor-pointer hover:border-accent transition-colors">
              <img src={reel.img} alt="Reel Thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              
              {/* Overlay UI mimicking social media */}
              <div className="absolute bottom-4 left-4 right-4 text-foreground">
                <div className="flex items-center gap-1 mb-2">
                   <Play className="w-4 h-4 text-accent fill-accent" />
                   <span className="text-sm font-bold text-white shadow-black drop-shadow-md">{reel.views}</span>
                </div>
                <h3 className="font-bold text-sm line-clamp-2 text-white drop-shadow-md">Behind the scenes at the studio #urchin #creative</h3>
              </div>
              <div className="absolute right-4 bottom-20 flex flex-col gap-4 items-center">
                 <div className="flex flex-col items-center"><Heart className="w-6 h-6 text-foreground hover:fill-accent hover:text-accent drop-shadow-lg transition-colors" /><span className="text-xs font-bold text-white drop-shadow-md mt-1">10K</span></div>
                 <div className="flex flex-col items-center"><MessageCircle className="w-6 h-6 text-white drop-shadow-lg" /><span className="text-xs font-bold text-white drop-shadow-md mt-1">245</span></div>
                 <div className="flex flex-col items-center"><Share2 className="w-6 h-6 text-white drop-shadow-lg" /><span className="text-xs font-bold text-white drop-shadow-md mt-1">Share</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3. Social Gallery (Instagram Style)
const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  ];

  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded border border-accent bg-accent/10 flex items-center justify-center p-1.5">
             <div className="w-full h-full border-2 border-accent rounded-[4px] relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full border-2 border-accent"></div>
               <div className="absolute top-0.5 right-0.5 w-0.5 h-0.5 bg-accent rounded-full"></div>
             </div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground uppercase tracking-tight">The Gallery Feed</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {images.map((img, idx) => (
            <div key={idx} className="aspect-square relative group overflow-hidden bg-secondary border border-border cursor-pointer hover:border-accent transition-colors p-2">
              <img src={img} alt="Gallery Post" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 m-2">
                <div className="flex items-center gap-2 text-accent font-bold text-xl"><Heart className="w-6 h-6 fill-accent" /> 4.2K</div>
                <div className="flex items-center gap-2 text-accent font-bold text-xl"><MessageCircle className="w-6 h-6 fill-accent" /> 128</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 4. Video Channel (YouTube Style)
const VideoChannelSection = () => {
  return (
    <section className="py-24 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <div className="flex items-center gap-3">
            <Video className="w-8 h-8 text-accent" />
            <h2 className="text-3xl md:text-5xl font-bold text-foreground uppercase tracking-tight">Watch Now</h2>
          </div>
          <Button variant="outline" className="border-border hover:border-accent hover:text-accent font-bold rounded-none uppercase tracking-widest hidden sm:flex">
             View All
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&q=80", title: "Inside the Biggest Creator Event in Africa", duration: "14:20", views: "250K Views • 1 week ago" },
            { img: "https://images.unsplash.com/photo-1478147424096-e1704aa8c9e5?w=1200&q=80", title: "How Digital Branding is Changing the Game", duration: "08:45", views: "120K Views • 3 days ago" }
          ].map((video, idx) => (
            <div key={idx} className="group cursor-pointer bg-background border border-border p-3 hover:border-accent transition-colors">
              <div className="relative aspect-video bg-secondary overflow-hidden mb-4">
                <img src={video.img} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center bg-background/20 group-hover:bg-transparent transition-colors">
                   <div className="w-16 h-16 bg-accent border border-accent rounded-none flex items-center justify-center text-background scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-8 h-8 ml-1 fill-background" />
                   </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-background/90 border border-border px-3 py-1 text-xs font-bold text-accent tracking-widest uppercase">
                  {video.duration}
                </div>
              </div>
              <div className="px-2">
                 <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">{video.title}</h3>
                 <p className="text-foreground/60 text-sm font-bold uppercase tracking-wider">{video.views}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-8 border-border hover:border-accent hover:text-accent font-bold rounded-none uppercase tracking-widest sm:hidden">
            View All
        </Button>
      </div>
    </section>
  );
};

// 5. Live Media
const LiveMediaSection = () => (
  <section className="py-24 bg-background border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center justify-between mb-12 border-b border-border pb-4">
         <h2 className="text-3xl md:text-5xl font-bold text-foreground uppercase tracking-tight flex items-center gap-3">
           Live Streams
         </h2>
         <span className="text-red-500 bg-red-500/10 border border-red-500/30 px-4 py-2 font-bold tracking-wider uppercase text-sm flex items-center gap-2 animate-pulse">
          <span className="w-2 h-2 bg-red-500 rounded-full shrink-0"></span> ON AIR
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Live Podcast */}
        <div className="bg-secondary border border-border p-8 md:p-12 flex flex-col items-center text-center relative overflow-hidden group hover:border-accent transition-colors">
          <div className="w-full h-1 bg-accent absolute top-0 left-0"></div>
          <div className="w-40 h-40 rounded-full border-4 border-border bg-background flex items-center justify-center mb-8 mt-4 relative group-hover:border-accent transition-colors shadow-lg">
             <Mic className="w-16 h-16 text-foreground/50 group-hover:text-accent transition-colors" />
             <div className="absolute -inset-6 border border-accent/20 rounded-full animate-[ping_2s_linear_infinite] opacity-50"></div>
             <div className="absolute -inset-10 border border-border/50 rounded-full animate-[ping_3s_linear_infinite] opacity-30"></div>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 uppercase tracking-wide">The Culture Shift Podcast</h3>
          <p className="text-foreground/70 mb-10 font-light text-lg">Discussing the impact of digital media on African artistry.</p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold w-full rounded-none uppercase tracking-widest py-6 border border-primary">
             Tune In Now <Play className="w-4 h-4 ml-2 fill-primary-foreground" />
          </Button>
        </div>

        {/* Live Radio */}
        <div className="bg-secondary border border-border p-8 md:p-12 flex flex-col justify-between relative overflow-hidden group hover:border-accent transition-colors">
          <div className="w-full h-1 bg-primary absolute top-0 left-0"></div>
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Radio className="text-accent w-8 h-8" />
              <span className="text-foreground font-bold uppercase tracking-widest text-2xl">Hive Radio</span>
            </div>
            
            <div className="mb-4 bg-background border border-border p-8">
               <span className="text-red-500 text-xs font-bold uppercase tracking-widest mb-3 block animate-pulse">Now Playing</span>
               <h3 className="text-3xl font-bold text-foreground mb-3 truncate">Afrobeats Top 50</h3>
               <p className="text-foreground/60 uppercase tracking-widest font-bold text-sm">DJ Chronic • Live Set</p>
            </div>
          </div>
          
          <div className="mt-8 bg-background border border-border p-6 flex flex-col sm:flex-row gap-6 items-center justify-between">
            <button className="w-16 h-16 bg-accent rounded-none flex items-center justify-center text-background hover:scale-105 transition-transform shrink-0 border border-accent">
              <Play className="w-6 h-6 ml-1 fill-background" />
            </button>
            <div className="flex gap-1.5 h-12 items-center flex-1 justify-center sm:justify-start">
               {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-2 bg-accent rounded-none animate-[pulse_1s_ease-in-out_infinite]" style={{height: `${Math.max(20, Math.random() * 100)}%`, animationDelay: `${i*0.1}s`}}></div>
               ))}
            </div>
            <div className="text-foreground/50 font-bold uppercase tracking-widest border border-border bg-secondary px-6 py-3 shrink-0">102.5 FM</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 6. Connect Ecosystem (Two massive image blocks)
const ConnectSection = () => (
  <section className="py-2 bg-background border-b border-border">
    <div className="grid md:grid-cols-2 gap-2">
      {/* For Creators */}
      <div className="relative aspect-[4/3] md:aspect-auto md:h-[600px] group overflow-hidden bg-secondary">
        <img src="https://images.unsplash.com/photo-1516280440502-a7f4aa3e4456?w=1200&q=80" alt="Creators" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col items-start border-b-8 border-accent">
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 border border-accent bg-accent/10 px-4 py-1">For Creators</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground uppercase tracking-tight mb-6">Build Your<br/>Audience.</h2>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 rounded-none uppercase tracking-widest border border-primary">
            Join The Hive
          </Button>
        </div>
      </div>

      {/* For Brands */}
      <div className="relative aspect-[4/3] md:aspect-auto md:h-[600px] group overflow-hidden bg-secondary">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80" alt="Brands" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col items-start border-b-8 border-primary">
          <span className="text-foreground font-bold tracking-widest uppercase text-sm mb-4 border border-foreground/30 bg-secondary/80 px-4 py-1">For Brands</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground uppercase tracking-tight mb-6">Connect To<br/>Culture.</h2>
          <Button variant="outline" className="border-border bg-secondary text-foreground hover:border-accent hover:text-accent font-bold px-10 py-6 rounded-none uppercase tracking-widest">
            Advertise With Us
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// 7. Impact / Stats
const ImpactSection = () => (
  <section className="py-24 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {[
          { label: "Views", value: "50M+" },
          { label: "Creators", value: "250+" },
          { label: "Campaigns", value: "120+" },
          { label: "Reach", value: "5M+" }
        ].map((stat, i) => (
          <div key={i} className="text-center group bg-background border border-border p-8 hover:border-accent transition-colors">
            <div className="text-5xl md:text-6xl font-bold text-foreground mb-6 group-hover:text-accent transition-colors">
              {stat.value}
            </div>
            <div className="h-0.5 w-16 bg-border mx-auto mb-6 group-hover:bg-accent transition-colors"></div>
            <div className="text-sm font-bold uppercase tracking-widest text-foreground/50 group-hover:text-foreground transition-colors">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 8. Exit
const ExitSection = () => (
  <section className="py-32 bg-background relative text-center flex items-center justify-center min-h-[50vh] overflow-hidden">
    <div className="absolute inset-0 opacity-40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </div>
    
    <div className="container relative z-10 px-4">
      <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground uppercase tracking-tighter mb-8 leading-tight">
        Don't just watch.<br/>
        <span className="text-accent">Be part of the feed.</span>
      </h2>
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 border border-primary font-bold px-12 py-8 text-lg rounded-none uppercase tracking-widest mt-4">
         Start Creating
      </Button>
    </div>
  </section>
);


const SouthWestHive = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <HeroSection />
      <ReelsSection />
      <GallerySection />
      <VideoChannelSection />
      <LiveMediaSection />
      <ConnectSection />
      <ImpactSection />
      <ExitSection />
      <Footer />
    </div>
  );
};

export default SouthWestHive;

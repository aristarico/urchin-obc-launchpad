import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  Play, Video, Mic, Radio, Smartphone, Heart, MessageCircle, Share2, Megaphone, Target, Zap
} from "lucide-react";

import reel1 from "@/assets/Images/SouthWestHive/reel1.png";
import reel2 from "@/assets/Images/SouthWestHive/reel2.png";
import reel3 from "@/assets/Images/SouthWestHive/reel3.png";
import reel4 from "@/assets/Images/SouthWestHive/reel4.png";

import yt1 from "@/assets/Images/SouthWestHive/yt1.png";
import yt2 from "@/assets/Images/SouthWestHive/yt2.png";

import gallery1 from "@/assets/Images/SouthWestHive/gallery1.png";
import gallery2 from "@/assets/Images/SouthWestHive/gallery2.png";
import gallery3 from "@/assets/Images/SouthWestHive/gallery3.png";
import gallery4 from "@/assets/Images/SouthWestHive/gallery4.png";
import gallery5 from "@/assets/Images/SouthWestHive/gallery5.png";
import gallery6 from "@/assets/Images/SouthWestHive/gallery6.png";

import creatorImg from "@/assets/Images/SouthWestHive/creator.png";
import brandImg from "@/assets/Images/SouthWestHive/brand.png";


// 1. Hero
const HeroSection = () => (
  <section className="relative min-h-[75vh] flex items-center justify-center bg-background overflow-hidden pt-20 border-b border-border">
    <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />
    <div 
      className="absolute inset-0 opacity-10 mix-blend-luminosity"
      style={{
        backgroundImage: `url(${yt1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
    
    <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 border border-border bg-secondary/80 backdrop-blur-sm mb-4 uppercase tracking-widest text-xs font-bold text-accent">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
        LIVE DIGITAL HUB
      </div>
      <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground mb-4 tracking-tighter uppercase leading-none">
        Culture In <span className="text-accent">Motion.</span>
      </h1>
      <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto mb-8 font-light border-l-4 border-accent pl-4 text-left">
        The social engine of URCHIN'OBC. Amplifying African creators, brands, and digital trends. We bridge the gap between pure talent and mass distribution.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-none border border-primary uppercase tracking-widest text-xs">
          Scroll The Feed
        </Button>
      </div>
    </div>
  </section>
);

// 2. The Reels / Shorts Feed (TikTok Style)
const ReelsSection = () => {
  const reels = [
    { id: 1, views: "1.2M", img: reel1, title: "Influencer Diaries: Nairobi Edition" },
    { id: 2, views: "850K", img: reel2, title: "Behind The Scenes: Elite Fashion Shoot" },
    { id: 3, views: "2.4M", img: reel3, title: "The Culture Shift Podcast Live" },
    { id: 4, views: "500K", img: reel4, title: "Street Style Dance Off #Vibes" }
  ];

  return (
    <section className="py-16 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
           <div className="max-w-xl">
             <div className="flex items-center gap-2 mb-2">
               <Smartphone className="w-6 h-6 text-accent" />
               <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight">Shorts & Reels</h2>
             </div>
             <p className="text-sm text-foreground/70">
               Bite-sized, high-impact content designed to go viral. We capture the energy of the streets and translate it into multi-platform digital growth.
             </p>
           </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {reels.map((reel) => (
            <div key={reel.id} className="relative aspect-[9/16] bg-background border border-border overflow-hidden group cursor-pointer hover:border-accent transition-colors">
              <img src={reel.img} alt="Reel" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              
              <div className="absolute bottom-3 left-3 right-8 text-foreground">
                <div className="flex items-center gap-1 mb-1">
                   <Play className="w-3 h-3 text-accent fill-accent" />
                   <span className="text-xs font-bold text-white shadow-black drop-shadow-md">{reel.views}</span>
                </div>
                <h3 className="font-bold text-xs line-clamp-2 text-white drop-shadow-md leading-tight">{reel.title}</h3>
              </div>
              <div className="absolute right-2 bottom-12 flex flex-col gap-3 items-center">
                 <div className="flex flex-col items-center"><Heart className="w-5 h-5 text-foreground hover:fill-accent hover:text-accent drop-shadow-lg transition-colors" /><span className="text-[10px] font-bold text-white drop-shadow-md mt-0.5">10K</span></div>
                 <div className="flex flex-col items-center"><MessageCircle className="w-5 h-5 text-white drop-shadow-lg" /><span className="text-[10px] font-bold text-white drop-shadow-md mt-0.5">245</span></div>
                 <div className="flex flex-col items-center"><Share2 className="w-5 h-5 text-white drop-shadow-lg" /><span className="text-[10px] font-bold text-white drop-shadow-md mt-0.5">Share</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 3. Social Gallery (Instagram Style + Info)
const GallerySection = () => {
  const images = [ gallery1, gallery2, gallery3, gallery4, gallery5, gallery6 ];

  const services = [
    { title: "Digital Branding", desc: "Identity and positioning for modern creators.", icon: Megaphone },
    { title: "Ad Campaigns", desc: "Paid strategy and high ROI targeted ads.", icon: Target },
    { title: "Content Creation", desc: "Premium grade media shoots and vlogs.", icon: Zap },
  ];

  return (
    <section className="py-16 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-1/3">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight mb-4 flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm border border-accent bg-accent/20"></span>
              The Gallery Feed
            </h2>
            <p className="text-sm text-foreground/70 mb-8 border-l-2 border-border pl-3">
              Explore our visual campaigns. At South West Hive, we don't just shoot media; we craft digital identities. Check out our core services below.
            </p>
            <div className="flex flex-col gap-4">
              {services.map((srv, i) => (
                <div key={i} className="p-4 bg-secondary border border-border hover:border-accent transition-colors flex gap-4 items-start">
                   <srv.icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                   <div>
                     <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-1">{srv.title}</h3>
                     <p className="text-xs text-foreground/60">{srv.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-2/3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="aspect-square relative group overflow-hidden bg-secondary border border-border cursor-pointer hover:border-accent transition-colors p-1.5">
                  <img src={img} alt="Gallery Post" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 m-1.5">
                    <div className="flex items-center gap-1.5 text-accent font-bold text-sm"><Heart className="w-4 h-4 fill-accent" /> 4.2K</div>
                    <div className="flex items-center gap-1.5 text-accent font-bold text-sm"><MessageCircle className="w-4 h-4 fill-accent" /> 128</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// 4. Video Channel (YouTube Style)
const VideoChannelSection = () => {
  return (
    <section className="py-16 bg-secondary border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Video className="w-6 h-6 text-accent" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight">Watch Now</h2>
          </div>
          <Button variant="outline" className="border-border hover:border-accent hover:text-accent font-bold rounded-none uppercase tracking-widest text-xs hidden sm:flex h-9 px-4">
             View All Series
          </Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { img: yt1, title: "Inside the Biggest Creator Event in Africa", duration: "14:20", views: "250K Views • 1 week ago", desc: "A deep dive into how digital summits are redefining the African narrative and giving creatives a global platform." },
            { img: yt2, title: "Behind The Edit: Professional Media Production", duration: "08:45", views: "120K Views • 3 days ago", desc: "We sit down with our top video editors to understand the intense workflow behind a viral brand campaign." }
          ].map((video, idx) => (
            <div key={idx} className="group cursor-pointer bg-background border border-border p-2 hover:border-accent transition-colors flex flex-col md:flex-row gap-4">
              <div className="relative aspect-video md:w-1/2 bg-secondary overflow-hidden shrink-0">
                <img src={video.img} alt={video.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center bg-background/20 group-hover:bg-transparent transition-colors">
                   <div className="w-10 h-10 bg-accent border border-accent rounded-none flex items-center justify-center text-background scale-90 group-hover:scale-100 transition-transform">
                      <Play className="w-4 h-4 ml-0.5 fill-background" />
                   </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-background/90 border border-border px-2 py-0.5 text-[10px] font-bold text-accent tracking-widest uppercase">
                  {video.duration}
                </div>
              </div>
              <div className="p-2 md:p-0 md:py-2 md:pr-2 flex flex-col justify-center">
                 <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors mb-1 line-clamp-2">{video.title}</h3>
                 <p className="text-foreground/50 text-[10px] font-bold uppercase tracking-wider mb-2">{video.views}</p>
                 <p className="text-xs text-foreground/70 line-clamp-3 leading-relaxed hidden sm:block">{video.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. Live Media
const LiveMediaSection = () => (
  <section className="py-16 bg-background border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center justify-between mb-8 border-b border-border pb-3">
         <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight flex items-center gap-2">
           Live Streams
         </h2>
         <span className="text-red-500 bg-red-500/10 border border-red-500/30 px-3 py-1.5 font-bold tracking-wider uppercase text-xs flex items-center gap-1.5 animate-pulse">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0"></span> ON AIR
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Live Podcast */}
        <div className="bg-secondary border border-border p-6 flex items-center gap-6 relative overflow-hidden group hover:border-accent transition-colors">
          <div className="w-1 h-full bg-accent absolute top-0 left-0"></div>
          <div className="w-24 h-24 shrink-0 rounded-full border-2 border-border bg-background flex items-center justify-center relative group-hover:border-accent transition-colors shadow-lg hidden sm:flex">
             <Mic className="w-8 h-8 text-foreground/50 group-hover:text-accent transition-colors" />
             <div className="absolute -inset-2 border border-accent/20 rounded-full animate-[ping_2s_linear_infinite] opacity-50"></div>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-foreground mb-1 uppercase tracking-wide">The Culture Shift Podcast</h3>
            <p className="text-foreground/70 mb-4 font-light text-sm">Live discussions on the impact of digital media on African artistry.</p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold rounded-none uppercase tracking-widest text-xs h-9 px-6 border border-primary">
               Tune In <Play className="w-3 h-3 ml-2 fill-primary-foreground" />
            </Button>
          </div>
        </div>

        {/* Live Radio */}
        <div className="bg-secondary border border-border p-6 relative overflow-hidden group hover:border-accent transition-colors">
          <div className="w-1 h-full bg-primary absolute top-0 left-0"></div>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Radio className="text-accent w-5 h-5" />
              <span className="text-foreground font-bold uppercase tracking-widest text-lg">Hive Radio</span>
            </div>
            <span className="text-red-500 text-[10px] font-bold uppercase tracking-widest animate-pulse border border-red-500/30 px-2 py-0.5 rounded-sm">Playing</span>
          </div>
          
          <div className="bg-background border border-border p-4 mb-4">
             <h3 className="text-lg font-bold text-foreground truncate mb-1">Afrobeats Top 50</h3>
             <p className="text-foreground/60 uppercase tracking-widest font-bold text-[10px]">DJ Chronic • Live Set</p>
          </div>
          
          <div className="flex gap-4 items-center justify-between">
            <button className="w-10 h-10 bg-accent flex items-center justify-center text-background hover:scale-105 transition-transform shrink-0 border border-accent">
              <Play className="w-4 h-4 ml-0.5 fill-background" />
            </button>
            <div className="flex gap-1 h-6 items-center flex-1 justify-center sm:justify-start overflow-hidden">
               {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-1.5 bg-accent animate-[pulse_1s_ease-in-out_infinite]" style={{height: `${Math.max(20, Math.random() * 100)}%`, animationDelay: `${i*0.1}s`}}></div>
               ))}
            </div>
            <div className="text-foreground/50 font-bold uppercase tracking-widest border border-border bg-background px-3 py-1.5 text-xs shrink-0">102.5 FM</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 6. Connect Ecosystem 
const ConnectSection = () => (
  <section className="bg-background border-b border-border">
    <div className="grid md:grid-cols-2">
      {/* For Creators */}
      <div className="relative aspect-[16/9] md:aspect-auto md:h-[400px] group overflow-hidden bg-secondary border-r border-border">
        <img src={creatorImg} alt="Creators" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-start border-b-4 border-accent">
          <span className="text-accent font-bold tracking-widest uppercase text-xs mb-2 border border-accent bg-accent/10 px-3 py-1">For Creators</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight mb-2">Build Your Audience.</h2>
          <p className="text-xs text-foreground/70 mb-4 max-w-sm hidden sm:block">Onboarding, media support, and content exposure to turn creativity into a professional career.</p>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-4 rounded-none uppercase tracking-widest border border-primary text-xs">
            Join The Hive
          </Button>
        </div>
      </div>

      {/* For Brands */}
      <div className="relative aspect-[16/9] md:aspect-auto md:h-[400px] group overflow-hidden bg-secondary">
        <img src={brandImg} alt="Brands" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-start border-b-4 border-primary">
          <span className="text-foreground font-bold tracking-widest uppercase text-xs mb-2 border border-foreground/30 bg-secondary/80 px-3 py-1">For Brands</span>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground uppercase tracking-tight mb-2">Connect To Culture.</h2>
          <p className="text-xs text-foreground/70 mb-4 max-w-sm hidden sm:block">Targeted brand campaigns, influencer marketing, and unparalleled reach in the markets that matter.</p>
          <Button variant="outline" className="border-border bg-secondary text-foreground hover:border-accent hover:text-accent font-bold px-6 py-4 rounded-none uppercase tracking-widest text-xs">
            Advertise With Us
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// 7. Impact / Stats
const ImpactSection = () => (
  <section className="py-16 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Views", value: "50M+" },
          { label: "Creators", value: "250+" },
          { label: "Campaigns", value: "120+" },
          { label: "Reach", value: "5M+" }
        ].map((stat, i) => (
          <div key={i} className="text-center group bg-background border border-border p-6 hover:border-accent transition-colors">
            <div className="text-3xl md:text-4xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
              {stat.value}
            </div>
            <div className="h-0.5 w-10 bg-border mx-auto mb-3 group-hover:bg-accent transition-colors"></div>
            <div className="text-xs font-bold uppercase tracking-widest text-foreground/50 group-hover:text-foreground transition-colors">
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
  <section className="py-20 bg-background relative text-center flex items-center justify-center min-h-[40vh] overflow-hidden">
    <div className="absolute inset-0 opacity-40">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </div>
    
    <div className="container relative z-10 px-4">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground uppercase tracking-tighter mb-4 leading-tight">
        Don't just watch.<br/>
        <span className="text-accent">Be part of the feed.</span>
      </h2>
      <p className="text-sm text-foreground/60 max-w-lg mx-auto mb-6">
        South West Hive is always looking for the next voice. Jump in.
      </p>
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 border border-primary font-bold px-10 py-5 text-sm rounded-none uppercase tracking-widest mt-2 h-12">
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

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, ShieldCheck, Sparkles, 
  Trophy, Music, Brush, Sprout, Heart, Target, Globe, BookOpen, HandHeart, CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Note: Replace these imports with actual images once uploaded or use placeholders for now
import foundationHeroImage from "@/assets/Images/FoundationPage/foundation_hero.png";
import hiddenGemsImage from "@/assets/Images/FoundationPage/hidden_gems.png";
import laroyalSportsImage from "@/assets/Images/FoundationPage/laroyal_sports.png";
import sidlingsAgricImage from "@/assets/Images/FoundationPage/sidlings_agric.png";
import breamtune254Image from "@/assets/Images/FoundationPage/breamtune254.png";
import bramksArtImage from "@/assets/Images/FoundationPage/bramks_art.png";

// Modern NGO Color Palette applied directly via Tailwind
// Emerald-900 (Dark Green): bg-teal-950
// Yellow/Lime (Accent): bg-yellow-400 or bg-[#ccff00] (Tailwind lime-400 or yellow-400)
// White: bg-white
// Off-White: bg-stone-50
// Text Dark: text-stone-900
// Text Gray: text-stone-600

const PaymentMethodsList = () => (
  <div className="space-y-4 mt-4">
    {[
      { name: "M-Pesa", desc: "Mobile Money Transfer", icon: "📱" },
      { name: "Bank Transfer", desc: "Direct Account Deposit", icon: "🏦" },
      { name: "Card Payments", desc: "Visa, Mastercard", icon: "💳" },
      { name: "Online Payments", desc: "PayPal, Stripe", icon: "🌐" }
    ].map(method => (
      <div key={method.name} className="flex items-center gap-4 p-4 rounded-xl bg-white border border-stone-200 shadow-sm hover:border-teal-600 transition-all cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-stone-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
          {method.icon}
        </div>
        <div>
          <h4 className="font-bold text-stone-900">{method.name}</h4>
          <p className="text-sm text-stone-500">{method.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

// 1. Hero Section
const HeroSection = () => (
  <section className="relative bg-white pt-20">
    <div className="relative h-[75vh] w-full lg:h-[85vh]">
      <img 
        src={foundationHeroImage} 
        alt="Children smiling" 
        className="w-full h-full object-cover"
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-teal-950/60" />
      
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-display uppercase drop-shadow-lg">
              Donate <br /> 
              <span className="text-yellow-400">For a Good Cause</span>
            </h1>
            <p className="text-xl text-stone-200 mb-10 max-w-2xl font-light">
              Where Talent Finds Its Beginning. A foundation built to discover, nurture, and empower Africa's next generation through art, sports, agriculture, and innovation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-teal-950 font-bold px-8 py-6 text-lg rounded-none">
                Donate Now
              </Button>
              <Button className="bg-white hover:bg-stone-100 text-teal-950 font-bold px-8 py-6 text-lg rounded-none">
                Watch Video
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Boxes Overlapping */}
      <div className="absolute -bottom-16 left-0 right-0 hidden lg:block z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 shadow-2xl">
            <div className="bg-white p-8 border-t-4 border-yellow-400 flex flex-col gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-2">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Become a Volunteer</h3>
              <p className="text-stone-600 text-sm">Join our mission to make a difference today and help communities in need.</p>
              <span className="text-teal-700 font-bold mt-2 hover:underline cursor-pointer flex items-center gap-1">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <div className="bg-teal-950 p-8 border-t-4 border-teal-700 flex flex-col gap-4 text-white">
              <div className="w-12 h-12 bg-teal-800 rounded-full flex items-center justify-center text-white mb-2">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Give Scholarship</h3>
              <p className="text-teal-100 text-sm">Empower the future: give a scholarship, open doors to education and inspire dreams.</p>
              <span className="text-yellow-400 font-bold mt-2 hover:underline cursor-pointer flex items-center gap-1">
                Discover <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <div className="bg-stone-100 p-8 border-t-4 border-yellow-400 flex flex-col gap-4">
              <div className="w-12 h-12 bg-stone-200 rounded-full flex items-center justify-center text-teal-700 mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-stone-900">Save Children</h3>
              <p className="text-stone-600 text-sm">Act now, save children - every small effort counts in protecting their future.</p>
              <span className="text-teal-700 font-bold mt-2 hover:underline cursor-pointer flex items-center gap-1">
                Details <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 2. Identity Section & Mission
const AboutFoundation = () => (
  <section className="pt-24 pb-16 lg:pt-40 lg:pb-24 bg-white relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2">
          <div className="relative">
            <img src={laroyalSportsImage} alt="About Foundation" className="rounded-2xl shadow-xl w-full" />
            <div className="absolute -bottom-8 -right-8 bg-yellow-400 p-8 text-center rounded-xl shadow-lg hidden md:block">
              <span className="block text-4xl font-bold text-teal-950">25+</span>
              <span className="block text-sm font-medium text-teal-900 mt-1 uppercase">Programs<br/>Launched</span>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 space-y-8">
          <div>
            <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm mb-2 block flex items-center gap-2">
              <span className="w-8 h-0.5 bg-yellow-500"></span> About Our Charity
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 leading-tight">
              We're Creating Hope Where It's Needed Most
            </h2>
          </div>
          
          <p className="text-lg text-stone-600 leading-relaxed">
            The <strong>URCHIN'OBC Foundation</strong> is the social impact arm of the ecosystem—designed to open doors where none existed. It is a system built to identify raw potential, nurture it with structure, and guide it into opportunity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-stone-900">Our Mission</h4>
                <p className="text-stone-600 outline-none text-sm mt-1">Transform raw talent into skill, confidence, and opportunity.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-stone-900">Our Vision</h4>
                <p className="text-stone-600 outline-none text-sm mt-1">Build an empowered generation through creativity and discipline.</p>
              </div>
            </div>
          </div>
          
          <div className="pt-4 flex items-center gap-6">
            <Button className="bg-teal-950 hover:bg-teal-900 text-white px-8 py-6 rounded-none">
              Discover More
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Heart className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <span className="block text-sm text-stone-500">Start Donating</span>
                <span className="block font-bold text-stone-900">+254 700 000 000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// 3. How Can You Help (Yellow Banner Section)
const HelpBanner = () => (
  <section className="bg-yellow-400 py-20 relative">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-teal-950 uppercase">How Can You Help?</h2>
        <p className="mt-4 text-teal-900 max-w-2xl mx-auto font-medium">
          Join the Foundation in our mission to make a difference. Your support fuels our efforts to raise funds and help people in need.
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
        {[
          { title: "Identify", icon: Sparkles },
          { title: "Nurture", icon: ShieldCheck },
          { title: "Guide", icon: Target },
          { title: "Unlock", icon: Heart }
        ].map(item => (
          <div key={item.title} className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-2xl bg-teal-950/10 flex items-center justify-center mb-4 hover:bg-teal-950 hover:text-white transition-colors cursor-pointer group">
              <item.icon className="w-8 h-8 text-teal-950 group-hover:text-white transition-colors" />
            </div>
            <h4 className="font-bold text-teal-950 uppercase tracking-widest text-sm">{item.title}</h4>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// 4. Programs Section
const programs = [
  {
    id: "hidden-gems",
    title: "Hidden Gems",
    subtitle: "Movement & Rhythm",
    description: "Where dancers are discovered, trained, and refined into performers. Transforming passion into performance.",
    image: hiddenGemsImage,
    tag: "Arts & Culture"
  },
  {
    id: "laroyal",
    title: "LaRoyal",
    subtitle: "Athletic Greatness",
    description: "Developing young athletes through structured sports programs. Building not just players, but leaders.",
    image: laroyalSportsImage,
    tag: "Sports"
  },
  {
    id: "sidlings",
    title: "Sidlings",
    subtitle: "Agriculture Innovations",
    description: "Introducing youth to agriculture as both a life skill and an economic opportunity. Blending sustainability with innovation.",
    image: sidlingsAgricImage,
    tag: "Agriculture"
  },
  {
    id: "breamtune254",
    title: "BreamTune254",
    subtitle: "Sound Becomes Identity",
    description: "Nurturing musical talent—from recording and production to artist development—giving youth a global platform.",
    image: breamtune254Image,
    tag: "Music Studio"
  },
  {
    id: "bramks",
    title: "Bramks",
    subtitle: "Creative Minds",
    description: "A nurturing space for artistic and gifted individuals, helping them refine their abilities and turn creativity to purpose.",
    image: bramksArtImage,
    tag: "Creative Art"
  }
];

const ProgramsSection = () => {
  return (
    <section className="py-24 bg-stone-50 relative" id="programs">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm mb-2 block">
            Popular Causes
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 uppercase">
            Locate a program to Support
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-yellow-400 text-teal-950 text-xs font-bold px-3 py-1 uppercase rounded-sm">
                  {program.tag}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-stone-900 mb-2 group-hover:text-teal-700 transition-colors">
                  {program.title}
                </h3>
                <p className="text-stone-500 text-sm mb-6 line-clamp-3">
                  {program.description}
                </p>
                
                {/* Progress bar visual to match typical NGO style */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold text-stone-600 mb-2">
                    <span>Goal: Structured Pathway</span>
                    <span className="text-teal-700">Open Access</span>
                  </div>
                  <div className="w-full bg-stone-100 rounded-full h-2">
                    <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="bg-teal-950 hover:bg-teal-800 text-white px-6 py-2 rounded-none">
                        Support Program
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md bg-white border-stone-200">
                      <DialogHeader>
                        <DialogTitle className="text-2xl text-stone-900">Support {program.title}</DialogTitle>
                        <DialogDescription className="text-stone-500">
                          Choose a payment method below to complete your registration or donation for this program safely.
                        </DialogDescription>
                      </DialogHeader>
                      <PaymentMethodsList />
                    </DialogContent>
                  </Dialog>
                  
                  <span className="text-stone-400 hover:text-teal-600 transition-colors cursor-pointer p-2 border border-stone-200 rounded-none">
                    <Heart className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// 5. Membership & Access (Structured Pathway)
const PathwaySection = () => (
  <section className="py-20 bg-teal-950 relative overflow-hidden text-white">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-teal-900 rounded-l-[100px] opacity-20 hidden lg:block" />
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2">
          <span className="text-yellow-400 font-bold tracking-wider uppercase text-sm mb-2 block flex items-center gap-2">
            <span className="w-8 h-0.5 bg-yellow-400"></span> The Journey Forward
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Structured Access Model
          </h2>
          <p className="text-teal-100 text-lg mb-8 max-w-xl leading-relaxed">
            Every program within the foundation operates through a structured access model designed to ensure commitment, growth, and sustainability.
          </p>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-yellow-400 text-teal-950 font-bold flex items-center justify-center flex-shrink-0 text-xl">1</div>
              <div>
                <h4 className="text-xl font-bold">Registration</h4>
                <p className="text-teal-200">A one-time registration into the chosen program initiates the journey.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-yellow-400 text-teal-950 font-bold flex items-center justify-center flex-shrink-0 text-xl">2</div>
              <div>
                <h4 className="text-xl font-bold">Membership</h4>
                <p className="text-teal-200">A structured membership plan supports continuous development and access.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Not Everyone Has Access</h3>
            <p className="text-stone-500 mb-8">Your contribution helps unlock doors for talented individuals who would otherwise be left behind.</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-stone-50 p-4 border border-stone-200 rounded-xl text-center">
                <CheckCircle2 className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <h4 className="font-bold text-stone-900">Paid Members</h4>
                <p className="text-xs text-stone-500">Self-funded access</p>
              </div>
              <div className="bg-yellow-50 p-4 border border-yellow-200 rounded-xl text-center shadow-inner">
                <HandHeart className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <h4 className="font-bold text-stone-900">Sponsored</h4>
                <p className="text-xs text-stone-500">Supported by donors</p>
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full bg-yellow-400 hover:bg-yellow-500 text-teal-950 font-bold py-6 text-lg rounded-none shadow-md">
                  Sponsor a Talent
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white border-stone-200">
                <DialogHeader>
                  <DialogTitle className="text-2xl text-stone-900">Sponsor a Talent</DialogTitle>
                  <DialogDescription className="text-stone-500">
                    Make a direct impact today. Choose a secure payment method below.
                  </DialogDescription>
                </DialogHeader>
                <PaymentMethodsList />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Foundation = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-white text-stone-800">
      {/* We keep the global Navbar, but the content below will override global styles via Tailwind constraints */}
      <Navbar />
      <HeroSection />
      <AboutFoundation />
      <HelpBanner />
      <ProgramsSection />
      <PathwaySection />
      <Footer />
    </div>
  );
};

export default Foundation;

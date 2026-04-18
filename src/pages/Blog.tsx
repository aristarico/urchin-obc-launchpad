import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Calendar, Tag, ChevronRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// Article data
const articles = [
  {
    id: 1,
    title: "URCHIN'OBC Launches New Innovation Hub in Nairobi",
    excerpt: "A new state-of-the-art facility designed to nurture tech startups and creative enterprises across East Africa.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
    category: "News",
    date: "December 18, 2024",
    featured: true,
  },
  {
    id: 2,
    title: "How AI is Transforming Creative Industries in Kenya",
    excerpt: "Exploring the intersection of artificial intelligence and creative expression in the African context.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop",
    category: "Innovation",
    date: "December 15, 2024",
    featured: false,
  },
  {
    id: 3,
    title: "Meet Our Rising Stars: Talent Showcase 2024",
    excerpt: "Celebrating the exceptional artists, musicians, and creators who are shaping the future of African creativity.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop",
    category: "Talent",
    date: "December 12, 2024",
    featured: false,
  },
  {
    id: 4,
    title: "Community Outreach: Foundation URCHIN Impact Report",
    excerpt: "A comprehensive look at how our community initiatives are creating lasting change in local communities.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format&fit=crop",
    category: "Community",
    date: "December 10, 2024",
    featured: false,
  },
  {
    id: 5,
    title: "Upcoming: URCHIN'OBC Annual Innovation Summit 2025",
    excerpt: "Join us for the biggest gathering of innovators, creators, and changemakers in the region.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
    category: "Events",
    date: "December 8, 2024",
    featured: false,
  },
  {
    id: 6,
    title: "The Future of Music Production in Africa",
    excerpt: "The Bream Records shares insights on emerging trends and opportunities in the African music industry.",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&auto=format&fit=crop",
    category: "Innovation",
    date: "December 5, 2024",
    featured: false,
  },
  {
    id: 7,
    title: "Youth Empowerment Through Creative Skills Training",
    excerpt: "How our talent development programs are equipping young Kenyans with industry-ready skills.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop",
    category: "Talent",
    date: "December 3, 2024",
    featured: false,
  },
  {
    id: 8,
    title: "South-West Hive: Redefining Digital Branding",
    excerpt: "Our branding subsidiary shares case studies from recent successful campaigns.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
    category: "News",
    date: "December 1, 2024",
    featured: false,
  },
  {
    id: 9,
    title: "Tech Incubation Success Stories: Startups to Watch",
    excerpt: "Spotlight on innovative startups that emerged from our technology incubation program.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop",
    category: "Innovation",
    date: "November 28, 2024",
    featured: false,
  },
];

const categories = ["All", "News", "Innovation", "Talent", "Events", "Community"];

const newsUpdates = [
  "URCHIN'OBC receives innovation award from Kenya ICT Authority",
  "New partnership announced with leading tech accelerator",
  "Foundation URCHIN launches scholarship program for 100 students",
  "The Light Bender Studios completes production of award-winning documentary",
];

// Hero Banner Section
const BlogHero = () => (
  <section className="relative bg-background pt-20 border-b border-border">
    <div className="relative h-[50vh] w-full lg:h-[60vh] bg-secondary flex items-center justify-center">
      {/* Background Image Header */}
      <img 
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&auto=format&fit=crop"
        alt="Blog and News Header"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 md:px-6 py-20 text-center">
        <span className="inline-block px-4 py-2 mb-6 text-sm font-bold tracking-widest uppercase bg-accent text-background border border-border">
          Stories & Updates
        </span>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight text-foreground">
          Blog & <span className="text-accent">News.</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed border-l-4 border-primary pl-4 font-light">
          Insights, stories, updates, and ideas from the URCHIN'OBC ecosystem.
        </p>
      </div>
    </div>
  </section>
);

// Featured Article Section
const FeaturedArticle = () => {
  const featured = articles.find(a => a.featured);
  if (!featured) return null;

  return (
    <section className="py-24 bg-background relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12">
          <span className="text-accent text-sm font-bold uppercase tracking-widest flex items-center gap-2">
             <span className="w-8 h-0.5 bg-accent"></span> Featured Story
          </span>
        </div>
        
        <div className="group relative overflow-hidden bg-secondary border border-border flex flex-col lg:flex-row hover:border-accent transition-colors">
          {/* Image */}
          <div className="relative h-64 lg:h-[500px] w-full lg:w-1/2 overflow-hidden bg-background">
            <img 
              src={featured.image} 
              alt={featured.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 opacity-90 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute top-6 left-6 bg-background border border-border px-4 py-2 text-xs font-bold text-accent uppercase tracking-wider shadow-lg">
               {featured.category}
            </div>
          </div>
          
          {/* Content */}
          <div className="relative p-8 lg:p-16 flex flex-col justify-center w-full lg:w-1/2">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-bold text-foreground/60 flex items-center gap-2 uppercase tracking-wide">
                <Calendar className="w-4 h-4 text-accent" />
                {featured.date}
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight group-hover:text-accent transition-colors duration-300">
              {featured.title}
            </h2>
            
            <p className="text-foreground/80 text-lg mb-10 leading-relaxed font-light">
              {featured.excerpt}
            </p>
            
            <div>
               <Button className="group/btn bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-10 py-6 rounded-none border border-primary uppercase tracking-widest">
                 Read Article
                 <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
               </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Category Filters
const CategoryFilters = ({ activeCategory, setActiveCategory }: { activeCategory: string; setActiveCategory: (cat: string) => void }) => (
  <section className="py-12 bg-secondary border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300 border ${
              activeCategory === category
                ? "bg-accent text-accent-foreground border-accent"
                : "bg-background text-foreground hover:bg-background/80 hover:text-accent border-border"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  </section>
);

// Blog Grid
const BlogGrid = ({ activeCategory }: { activeCategory: string }) => {
  const filteredArticles = activeCategory === "All" 
    ? articles.filter(a => !a.featured) 
    : articles.filter(a => a.category === activeCategory && !a.featured);

  return (
    <section className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article 
              key={article.id}
              className="group relative flex flex-col bg-secondary border border-border hover:border-accent transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-background">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 group-hover:scale-105"
                />
                
                {/* Category tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-bold bg-background text-accent border border-border uppercase tracking-widest shadow">
                    {article.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/50 mb-4">
                  <Calendar className="w-4 h-4 text-accent" />
                  {article.date}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 line-clamp-2 text-foreground group-hover:text-accent transition-colors duration-300">
                  {article.title}
                </h3>
                
                <p className="text-foreground/70 text-sm mb-8 line-clamp-3 leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                
                <div className="pt-4 border-t border-border mt-auto">
                  <a 
                    href="#" 
                    className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-colors"
                  >
                    Read More
                    <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        {/* Load More */}
        <div className="mt-16 text-center">
          <Button 
            variant="outline" 
            className="border-border text-foreground hover:bg-secondary hover:text-accent hover:border-accent px-12 py-6 rounded-none font-bold uppercase tracking-widest"
          >
             Load More Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

// Latest News Strip
const NewsStrip = () => (
  <section className="py-6 bg-accent border-b border-border">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center gap-6 overflow-hidden">
        <span className="flex-shrink-0 px-4 py-2 bg-background text-accent text-xs font-bold uppercase tracking-widest border border-border shadow-md">
          Latest News
        </span>
        <div className="flex items-center gap-8 animate-marquee text-background font-medium">
          {newsUpdates.map((update, index) => (
            <span key={index} className="flex-shrink-0 flex items-center gap-4">
               {update}
               <span className="w-2 h-2 bg-background mx-4" />
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Newsletter Section
const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for subscribing! You'll receive our latest updates.");
    setEmail("");
  };

  return (
    <section className="py-24 bg-background relative border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto p-12 bg-secondary border border-border border-l-8 border-l-accent shadow-xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Stay <span className="text-accent">Updated.</span>
            </h2>
            <p className="text-foreground/70 text-lg font-light max-w-xl mx-auto">
              Subscribe to get the latest stories, innovations, and events direct from the URCHIN'OBC ecosystem.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
             <div className="flex-1">
               <Input
                 type="email"
                 placeholder="ENTER YOUR EMAIL ADDRESS"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
                 required
                 className="bg-background border border-border h-14 pl-6 pr-6 rounded-none focus:border-accent text-sm font-bold tracking-widest uppercase"
               />
             </div>
             <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 px-10 rounded-none uppercase tracking-widest">
               Subscribe
             </Button>
          </form>
          
          <p className="text-xs text-foreground/40 mt-6 text-center font-bold tracking-widest uppercase">
             No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};

// Main Page Component
const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-background font-sans">
      <Navbar />
      <BlogHero />
      <NewsStrip />
      <FeaturedArticle />
      <CategoryFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <BlogGrid activeCategory={activeCategory} />
      <NewsletterSection />
      <Footer />
    </main>
  );
};

export default Blog;

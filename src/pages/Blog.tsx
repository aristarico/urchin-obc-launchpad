import { useState } from "react";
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
  <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-16">
    {/* Background with warm cinematic overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
    
    {/* Decorative elements */}
    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
    
    <div className="container relative z-10 mx-auto px-4 md:px-6 py-20 text-center">
      <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase bg-accent/10 text-accent rounded-full border border-accent/20">
        Stories & Updates
      </span>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
        Blog & <span className="text-accent">News</span>
      </h1>
      <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
        Insights, stories, updates, and ideas from the URCHIN'OBC ecosystem.
      </p>
    </div>
  </section>
);

// Featured Article Section
const FeaturedArticle = () => {
  const featured = articles.find(a => a.featured);
  if (!featured) return null;

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8">
          <span className="text-accent text-sm font-medium uppercase tracking-wider">Featured Story</span>
        </div>
        
        <div className="group relative overflow-hidden rounded-2xl bg-secondary/30 border border-border/30">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 lg:h-[500px] overflow-hidden">
              <img 
                src={featured.image} 
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent lg:hidden" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/80" />
            </div>
            
            {/* Content */}
            <div className="relative p-8 lg:p-12 flex flex-col justify-center">
              <div className="absolute inset-0 bg-gradient-to-l from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className="px-3 py-1 text-xs font-medium bg-accent/20 text-accent rounded-full">
                    {featured.category}
                  </span>
                  <span className="text-sm text-foreground/50 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featured.date}
                  </span>
                </div>
                
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight group-hover:text-accent transition-colors duration-300">
                  {featured.title}
                </h2>
                
                <p className="text-foreground/60 text-lg mb-8 leading-relaxed">
                  {featured.excerpt}
                </p>
                
                <Button className="group/btn bg-accent hover:bg-accent/90 text-accent-foreground">
                  Read Article
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Category Filters
const CategoryFilters = ({ activeCategory, setActiveCategory }: { activeCategory: string; setActiveCategory: (cat: string) => void }) => (
  <section className="py-8">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
              activeCategory === category
                ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25"
                : "bg-secondary/50 text-foreground/70 hover:bg-secondary hover:text-foreground border border-border/30"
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
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredArticles.map((article) => (
            <article 
              key={article.id}
              className="group relative overflow-hidden rounded-xl bg-secondary/30 border border-border/30 hover:border-accent/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                
                {/* Category tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-background/80 backdrop-blur-sm text-accent rounded-full border border-accent/20">
                    {article.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-foreground/50 mb-3">
                  <Calendar className="w-4 h-4" />
                  {article.date}
                </div>
                
                <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-accent transition-colors duration-300">
                  {article.title}
                </h3>
                
                <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors"
                >
                  Read More
                  <ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-accent/5 via-transparent to-transparent" />
              </div>
            </article>
          ))}
        </div>
        
        {/* Load More */}
        <div className="mt-12 text-center">
          <Button 
            variant="outline" 
            className="border-accent/30 text-foreground hover:bg-accent/10 hover:border-accent/50 px-8"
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
  <section className="py-8 bg-secondary/20 border-y border-border/20">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center gap-6 overflow-hidden">
        <span className="flex-shrink-0 px-4 py-2 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider rounded">
          Latest
        </span>
        <div className="flex items-center gap-8 animate-marquee">
          {newsUpdates.map((update, index) => (
            <span key={index} className="flex-shrink-0 text-sm text-foreground/70 flex items-center gap-4">
              {update}
              <span className="w-1.5 h-1.5 rounded-full bg-accent/50" />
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
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-accent/10 rounded-full border border-accent/20">
            <Mail className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">Newsletter</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay <span className="text-accent">Updated</span>
          </h2>
          
          <p className="text-foreground/60 mb-8">
            Stay updated with the latest stories, innovations, and events from URCHIN'OBC.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-secondary/50 border-border/50 focus:border-accent h-12 pl-4 pr-4"
              />
              {/* Glow effect */}
              <div className="absolute inset-0 -z-10 bg-accent/10 blur-xl rounded-lg opacity-0 focus-within:opacity-100 transition-opacity" />
            </div>
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8">
              Subscribe
            </Button>
          </form>
          
          <p className="text-xs text-foreground/40 mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  );
};

// Main Page Component
const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <BlogHero />
      <FeaturedArticle />
      <CategoryFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <BlogGrid activeCategory={activeCategory} />
      <NewsStrip />
      <NewsletterSection />
      <Footer />
    </main>
  );
};

export default Blog;

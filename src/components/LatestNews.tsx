import { ArrowRight } from "lucide-react";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "URCHIN'OBC Launches New Talent Program",
    excerpt: "A comprehensive initiative aimed at discovering and nurturing emerging talents across Kenya.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    date: "Dec 5, 2024",
    category: "Announcements",
  },
  {
    id: 2,
    title: "Innovation Hub Partners with Tech Giants",
    excerpt: "Strategic partnerships to accelerate technological innovation and startup incubation.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    date: "Dec 2, 2024",
    category: "Partnerships",
  },
  {
    id: 3,
    title: "Community Impact Report 2024",
    excerpt: "Reflecting on a year of meaningful contributions to communities across East Africa.",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=600&h=400&fit=crop",
    date: "Nov 28, 2024",
    category: "Reports",
  },
];

const LatestNews = () => {
  return (
    <section className="relative py-24 md:py-32 bg-secondary overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
              Stay Updated
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-accent">
              Latest News & Articles
            </h2>
          </div>
          
          <a href="#" className="group flex items-center gap-2 text-accent hover:text-primary-foreground transition-colors duration-300">
            View All Articles
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group relative bg-background/50 rounded-xl overflow-hidden border border-border/30 hover:border-accent/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-background/30 to-transparent" />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs uppercase tracking-wider text-accent/80">{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-foreground/30" />
                  <span className="text-xs text-foreground/50">{article.date}</span>
                </div>
                
                <h3 className="text-xl font-semibold text-accent group-hover:text-primary-foreground transition-colors duration-300 mb-3 line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-foreground/70 text-sm leading-relaxed line-clamp-2 mb-4">
                  {article.excerpt}
                </p>
                
                <a href="#" className="inline-flex items-center gap-2 text-sm text-accent hover:text-primary-foreground transition-colors duration-300 group/link">
                  Read More
                  <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
              
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

import { ArrowRight } from "lucide-react";
import talentProgramImage from "@/assets/Images/HomePage/LatestNews/TalentProgram.png";
import innovationHubImage from "@/assets/Images/HomePage/LatestNews/InnovationHub.png";
import communityImpactImage from "@/assets/Images/HomePage/LatestNews/CommunityImpact.png";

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
    image: talentProgramImage,
    date: "Feb 5, 2026",
    category: "Announcements",
  },
  {
    id: 2,
    title: "Innovation Hub Partners with Tech Giants",
    excerpt: "Strategic partnerships to accelerate technological innovation and startup incubation.",
    image: innovationHubImage,
    date: "Mar 2, 2026",
    category: "Partnerships",
  },
  {
    id: 3,
    title: "Community Impact Report 2026",
    excerpt: "Reflecting on a year of meaningful contributions to communities across East Africa.",
    image: communityImpactImage,
    date: "Apr 5, 2026",
    category: "Reports",
  },
];

const LatestNews = () => {
  return (
    <section className="py-24 bg-background border-b border-border relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-accent flex items-center gap-2 mb-3">
               <span className="w-8 h-0.5 bg-accent"></span> Stay Updated
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Latest News & Blogs
            </h2>
          </div>
          <div className="hidden md:block">
            <a href="/blog" className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent hover:text-accent/80 transition-colors cursor-pointer group">
              View All Blogs 
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group relative bg-secondary border border-border flex flex-col hover:border-accent transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-background">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 opacity-80 group-hover:opacity-100 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-background border border-border px-3 py-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">
                    {article.category}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground/50 mb-4">
                  {article.date}
                </div>
                
                <h3 className="text-xl font-bold text-accent mb-4 line-clamp-2 group-hover:text-primary-foreground transition-colors duration-300">
                  {article.title}
                </h3>
                
                <p className="text-foreground/70 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">
                  {article.excerpt}
                </p>
                
                <div className="pt-4 border-t border-border mt-auto">
                  <a href="#" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent hover:text-primary-foreground transition-colors duration-300 group/link">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-12 flex justify-center md:hidden">
          <a href="/blog" className="group flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-widest hover:text-primary-foreground transition-colors duration-300">
            View All Blogs
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;

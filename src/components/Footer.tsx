import { Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const TikTok = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.22-1.15 4.39-2.9 5.86-1.63 1.35-3.8 2.02-5.91 1.76-2.18-.26-4.14-1.39-5.46-3.09-1.31-1.7-1.81-3.95-1.4-6.05.42-2.15 1.72-4.04 3.52-5.11 1.83-1.1 4.01-1.32 6.04-.61v4.06c-1.25-.41-2.69-.2-3.76.54-1.07.75-1.69 2.05-1.57 3.35.12 1.3.89 2.45 2.07 3.01 1.18.57 2.63.49 3.73-.25 1.11-.75 1.79-2.03 1.81-3.37.04-4.8.01-9.61.02-14.41z" />
  </svg>
);

const socialLinks = [
  { Icon: Instagram, href: "https://www.instagram.com/urchinobc?igsh=NTZiZXNma2V4OWpp" },
  { Icon: Youtube, href: "https://youtube.com/@bream.urchin?si=zKwxpa-MmenhF4vj" },
  { Icon: TikTok, href: "https://tiktok.com/@_hivebuzz" },
];

const Footer = () => {
  return (
    <footer className="relative bg-background border-t border-border/30">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1 text-center lg:text-left">
            <a href="/" className="logo-text text-2xl font-bold tracking-wider">
              URCHIN'OBC
            </a>
            <p className="mt-4 text-sm text-foreground/60 leading-relaxed max-w-xs mx-auto lg:mx-0">
              A talent-driven and technology-focused innovation hub empowering communities across East Africa.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mt-6">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-secondary/50 text-foreground/60 hover:bg-primary/30 hover:text-accent transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          
          {/* Subsidiaries */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Subsidiaries
            </h3>
            <ul className="space-y-3">
              {[
                "The Bream Records",
                "The Light Bender Studios",
                "South-West Hive",
                "Foundation URCHIN",
                "Darkling Franchise",
                "Shades of URCHIN",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-foreground/60 hover:text-accent transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["About Us", "Programs", "Innovations", "Careers", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-foreground/60 hover:text-accent transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {["Partner with Us", "Innovation Hub", "Talent Showcase", "Events", "Donate"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-foreground/60 hover:text-accent transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                <span className="text-sm text-foreground/60">
                  Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:info@urchinobc.com" className="text-sm text-foreground/60 hover:text-accent transition-colors duration-300">
                  info@urchinobc.org
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+254000000000" className="text-sm text-foreground/60 hover:text-accent transition-colors duration-300">
                  +254 000 000 000
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-border/20">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-foreground/50">
              © 2024 URCHIN'OBC. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-xs text-foreground/50 hover:text-accent transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";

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
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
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

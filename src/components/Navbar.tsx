import { useState } from "react";
import { Search, Menu, X } from "lucide-react";

const navItems = [
  "Businesses & Products",
  "About URCHIN'OBC",
  "Technology",
  "Sustainability",
  "Design",
  "Employees / Careers",
  "Foundation URCHIN",
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="logo-text text-xl font-bold tracking-wider">
              URCHIN'OBC
            </a>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="nav-link whitespace-nowrap text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <button
                className="p-2 text-foreground/80 hover:text-accent transition-colors duration-300"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="lg:hidden p-2 text-foreground/80 hover:text-accent transition-colors duration-300"
                aria-label="Menu"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-6 pt-16">
          {navItems.map((item, index) => (
            <a
              key={item}
              href="#"
              className={`text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300 ${
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms" }}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;

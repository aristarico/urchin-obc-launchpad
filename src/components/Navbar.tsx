import { Search, Menu } from "lucide-react";

const navItems = [
  "Products & Electronics",
  "Movies, TV & Music",
  "Games & Playstation",
  "Photography",
  "Sustainability",
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/30">
      <div className="container mx-auto px-6">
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
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

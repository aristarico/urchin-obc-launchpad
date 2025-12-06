import { Search } from "lucide-react";

const navItems = [
  "Businesses & Products",
  "About URCHIN'OBC",
  "Technology",
  "Sustainability",
  "Design",
  "Employees / Careers",
  "Investor Relations",
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="logo-text">
            URCHIN'OBC
          </a>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="nav-link whitespace-nowrap"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-6">
            <a href="#" className="nav-link hidden md:block">
              Contact Us
            </a>
            <button
              className="p-2 text-foreground/80 hover:text-accent transition-colors duration-300"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

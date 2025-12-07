import { useState } from "react";
import { Search, Menu, X, Plus, Minus, ChevronDown } from "lucide-react";

interface NavItem {
  label: string;
  subItems?: string[];
}

const navItems: NavItem[] = [
  {
    label: "Businesses & Products",
    subItems: [
      "THE BREAM RECORDS",
      "THE LIGHT BENDER STUDIOS",
      "SOUTH-WEST HIVE",
      "FOUNDATION URCHIN",
    ],
  },
  { label: "About URCHIN'OBC" },
  { label: "Technology" },
  { label: "Sustainability" },
  { label: "Design" },
  { label: "Employees / Careers" },
  { label: "Foundation URCHIN" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown(openMobileDropdown === label ? null : label);
  };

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
                <div key={item.label} className="relative">
                  {item.subItems ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="nav-link whitespace-nowrap text-sm font-medium flex items-center gap-1"
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {/* Desktop Dropdown */}
                      <div
                        className={`absolute top-full left-0 mt-2 min-w-[220px] bg-background border border-border/30 rounded-lg shadow-lg overflow-hidden transition-all duration-300 ${
                          openDropdown === item.label
                            ? "opacity-100 visible translate-y-0"
                            : "opacity-0 invisible -translate-y-2"
                        }`}
                      >
                        {item.subItems.map((subItem) => (
                          <a
                            key={subItem}
                            href="#"
                            className="block px-4 py-3 text-sm text-foreground/80 hover:text-accent hover:bg-accent/10 transition-colors duration-300"
                          >
                            {subItem}
                          </a>
                        ))}
                      </div>
                    </>
                  ) : (
                    <a
                      href="#"
                      className="nav-link whitespace-nowrap text-sm font-medium"
                    >
                      {item.label}
                    </a>
                  )}
                </div>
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
        <div className="flex flex-col items-center justify-center h-full space-y-4 pt-16">
          {navItems.map((item, index) => (
            <div
              key={item.label}
              className={`w-full max-w-xs transition-all duration-300 ${
                isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms" }}
            >
              {item.subItems ? (
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => toggleMobileDropdown(item.label)}
                    className="flex items-center gap-2 text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300"
                  >
                    {item.label}
                    {openMobileDropdown === item.label ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </button>
                  {/* Mobile Sub-links */}
                  <div
                    className={`flex flex-col items-center mt-2 space-y-2 overflow-hidden transition-all duration-300 ${
                      openMobileDropdown === item.label
                        ? "max-h-60 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {item.subItems.map((subItem) => (
                      <a
                        key={subItem}
                        href="#"
                        className="text-base text-foreground/60 hover:text-accent transition-colors duration-300"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  href="#"
                  className="block text-center text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;

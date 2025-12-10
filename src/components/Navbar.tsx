import { useState } from "react";
import { Search, Menu, X, ChevronDown, Plus, Minus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  "Businesses & Products",
  "About URCHIN'OBC",
  "Services and Products",
  "Careers",
  "Blog & News",
  "Join Us",
];

const businessSubLinks = [
  "Foundation Urchin",
  "The Light Bender Studios",
  "The Bream Records",
  "South - West Hive",
];

const joinUsSubLinks = [
  "Partner with Us",
  "Innovation Hub",
  "Talent Showcase",
  "Donate",
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBusinessExpanded, setIsBusinessExpanded] = useState(false);
  const [isJoinUsExpanded, setIsJoinUsExpanded] = useState(false);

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
                item === "Businesses & Products" ? (
                  <DropdownMenu key={item}>
                    <DropdownMenuTrigger className="nav-link whitespace-nowrap text-sm font-medium flex items-center gap-1 outline-none">
                      {item}
                      <ChevronDown className="w-3 h-3" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-background border-border/50 min-w-[200px]">
                      {businessSubLinks.map((subItem) => (
                        <DropdownMenuItem key={subItem} className="cursor-pointer hover:bg-accent/20">
                          <a href="#" className="w-full text-foreground/80 hover:text-accent">
                            {subItem}
                          </a>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : item === "Join Us" ? (
                  <DropdownMenu key={item}>
                    <DropdownMenuTrigger className="nav-link whitespace-nowrap text-sm font-medium flex items-center gap-1 outline-none">
                      {item}
                      <ChevronDown className="w-3 h-3" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="bg-background border-border/50 min-w-[200px]">
                      {joinUsSubLinks.map((subItem) => (
                        <DropdownMenuItem key={subItem} className="cursor-pointer hover:bg-accent/20">
                          <a href="#" className="w-full text-foreground/80 hover:text-accent">
                            {subItem}
                          </a>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : item === "About URCHIN'OBC" ? (
                  <a
                    key={item}
                    href="/about"
                    className="nav-link whitespace-nowrap text-sm font-medium"
                  >
                    {item}
                  </a>
                ) : (
                  <a
                    key={item}
                    href="#"
                    className="nav-link whitespace-nowrap text-sm font-medium"
                  >
                    {item}
                  </a>
                )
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
            item === "Businesses & Products" ? (
              <div key={item} className="flex flex-col items-center">
                <button
                  onClick={() => setIsBusinessExpanded(!isBusinessExpanded)}
                  className={`text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300 flex items-center gap-2 ${
                    isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms" }}
                >
                  {item}
                  {isBusinessExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                {isBusinessExpanded && (
                  <div className="flex flex-col items-center mt-3 space-y-3">
                    {businessSubLinks.map((subItem, subIndex) => (
                      <a
                        key={subItem}
                        href="#"
                        className="text-base text-foreground/60 hover:text-accent transition-all duration-300"
                        style={{ transitionDelay: `${subIndex * 30}ms` }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : item === "Join Us" ? (
              <div key={item} className="flex flex-col items-center">
                <button
                  onClick={() => setIsJoinUsExpanded(!isJoinUsExpanded)}
                  className={`text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300 flex items-center gap-2 ${
                    isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms" }}
                >
                  {item}
                  {isJoinUsExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                {isJoinUsExpanded && (
                  <div className="flex flex-col items-center mt-3 space-y-3">
                    {joinUsSubLinks.map((subItem, subIndex) => (
                      <a
                        key={subItem}
                        href="#"
                        className="text-base text-foreground/60 hover:text-accent transition-all duration-300"
                        style={{ transitionDelay: `${subIndex * 30}ms` }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : item === "About URCHIN'OBC" ? (
              <a
                key={item}
                href="/about"
                className={`text-xl font-medium text-foreground/80 hover:text-accent transition-all duration-300 ${
                  isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : "0ms" }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ) : (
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
            )
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;

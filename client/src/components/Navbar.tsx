import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Coffee } from "lucide-react";

interface NavbarProps {
  onNavigate?: (section: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "HOME" },
    { id: "heritage", label: "HERITAGE" },
    { id: "about", label: "ABOUT" },
    { id: "products", label: "PRODUCTS" },
    { id: "brewing", label: "BREWING GUIDE" },
    { id: "contact", label: "CONTACT" },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    onNavigate?.(id);
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-foreground/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 group"
            data-testid="logo-button"
          >
            <Coffee className="w-8 h-8 text-primary" />
            <span className="font-serif text-2xl font-bold text-white">
              KAHWAÉ <span className="text-primary">GOLD</span>
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`font-serif text-sm tracking-wider transition-colors relative group ${
                  activeSection === link.id
                    ? "text-primary"
                    : "text-white hover:text-primary"
                }`}
                data-testid={`nav-link-${link.id}`}
              >
                {link.label}
                <span
                  className={`absolute bottom-[-4px] left-0 h-0.5 bg-primary transition-all ${
                    activeSection === link.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-foreground/98 backdrop-blur-md py-6 px-4 space-y-4 border-t border-primary/20">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left font-serif text-sm tracking-wider py-2 transition-colors ${
                  activeSection === link.id
                    ? "text-primary"
                    : "text-white hover:text-primary"
                }`}
                data-testid={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

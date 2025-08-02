import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { config } from "@/config/site-config";
import logo from "@/assets/site-logo.jpg";

interface HeaderProps {
  onGetStarted: () => void;
}

export const Header = ({ onGetStarted }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-card border-b border-border/50"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <img src={logo} alt={config.site.name} className="h-12 w-auto" />
              <span className="text-xl font-bold text-foreground">
                {config.site.name}
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/about"
              className={`font-medium transition-colors ${
                location.pathname === "/about"
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`font-medium transition-colors ${
                location.pathname === "/services"
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              Services
            </Link>
            <Link
              to="/pick-and-drop"
              className={`font-medium transition-colors ${
                location.pathname === "/pick-and-drop"
                  ? "text-primary"
                  : "text-foreground hover:text-primary"
              }`}
            >
              Pick and Drop
            </Link>

            <button
              onClick={onGetStarted}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Get Quote
            </button>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a
                href={`tel:${config.contact.phone}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{config.contact.phone}</span>
              </a>
              <a
                href={`mailto:${config.contact.email}`}
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{config.contact.email}</span>
              </a>
            </div>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              onClick={onGetStarted}
              className="bg-gradient-primary text-white px-6 py-2 rounded-lg font-medium hover:shadow-glow transition-all duration-300"
            >
              Book Repair
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md"
          >
            <div className="py-6 space-y-4">
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block w-full text-left py-2 font-medium transition-colors ${
                  location.pathname === "/about"
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                About
              </Link>
              <Link
                to="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block w-full text-left py-2 font-medium transition-colors ${
                  location.pathname === "/services"
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                Services
              </Link>
              <Link
                to="/pick-and-drop"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block w-full text-left py-2 font-medium transition-colors ${
                  location.pathname === "/pick-and-drop"
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                Pick and Drop
              </Link>

              <button
                onClick={() => {
                  onGetStarted();
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                Get Quote
              </button>

              <div className="space-y-2 pt-4 border-t border-border/30">
                <a
                  href={`tel:${config.contact.phone}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{config.contact.phone}</span>
                </a>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{config.contact.email}</span>
                </a>
              </div>

              <Button
                onClick={() => {
                  onGetStarted();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-primary text-white py-3 rounded-lg font-medium mt-4"
              >
                Book Repair
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

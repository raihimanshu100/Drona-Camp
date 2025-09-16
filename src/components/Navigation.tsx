import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "react-router-dom";

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const isHome = location.pathname === "/";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-effect shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ✅ Logo */}
          <a
            href="/"
            className="flex items-center space-x-2"
            onClick={() => setIsOpen(false)}
          >
            <img
              src="/logo.png" // ✅ stored in public/
              alt="Drona Camp Logo"
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
            />
            <span className="text-xl font-bold text-gradient">Drona Camp</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) =>
              item.href.startsWith("#") ? (
                isHome ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className="nav-item text-sm font-medium"
                  >
                    {item.name}
                  </a>
                ) : (
                  <a
                    key={item.name}
                    href="/"
                    className="nav-item text-sm font-medium"
                  >
                    {item.name}
                  </a>
                )
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="nav-item text-sm font-medium"
                >
                  {item.name}
                </a>
              )
            )}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button asChild className="btn-hero">
              <a href="tel:+919868270007">
                <Phone className="w-4 h-4 mr-2" />
                Book Now
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 glass-effect border-t border-border/20">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) =>
                item.href.startsWith("#") ? (
                  isHome ? (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block nav-item text-base font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <a
                      key={item.name}
                      href="/"
                      className="block nav-item text-base font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </a>
                  )
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block nav-item text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              )}
              <Button asChild className="btn-hero w-full mt-4">
                <a href="tel:+917905113237">
                  <Phone className="w-4 h-4 mr-2" />
                  Book Now
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfhR1fWz4gyVfdHgWj1IVjkbF_vqVy8Vks3dbwm7LAK0KP12w/viewform?usp=publish-editor";

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/info", label: "Info" },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-3 md:py-6 flex items-center justify-between max-w-7xl mx-auto w-full backdrop-blur-md bg-background/50 md:bg-transparent"
      >
        <div className="flex items-center gap-8">
          <Link href="/">
            <span className="font-heading font-bold text-xl md:text-2xl text-white tracking-tight cursor-pointer hover:text-primary transition-colors duration-300">
              MyLaksh
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={cn(
                  "text-sm font-medium cursor-pointer transition-colors duration-300",
                  location === link.href ? "text-primary" : "text-muted-foreground hover:text-white"
                )}>
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          <a href={googleFormUrl} target="_blank" rel="noopener noreferrer">
            <Button 
              variant="outline" 
              className="border-white/20 hover:bg-white/10 hover:text-white text-white/90 rounded-full px-4 md:px-6 h-9 md:h-10 text-xs md:text-sm transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              Join Waitlist
            </Button>
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden text-white p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <span 
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-2xl font-heading font-bold cursor-pointer transition-colors duration-300 block py-2 border-b border-white/10",
                    location === link.href ? "text-primary" : "text-white"
                  )}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            
            <a href={googleFormUrl} target="_blank" rel="noopener noreferrer" className="mt-4">
              <Button 
                className="w-full h-12 rounded-full text-lg bg-gradient-to-r from-primary to-secondary text-white font-medium"
              >
                Join Waitlist
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
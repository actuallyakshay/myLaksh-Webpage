import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfhR1fWz4gyVfdHgWj1IVjkbF_vqVy8Vks3dbwm7LAK0KP12w/viewform?usp=publish-editor";

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/info", label: "Info" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between max-w-7xl mx-auto w-full backdrop-blur-md bg-background/50 md:bg-transparent"
    >
      <div className="flex items-center gap-8">
        <Link href="/">
          <span className="font-heading font-bold text-2xl text-white tracking-tight cursor-pointer hover:text-primary transition-colors duration-300">
            MyLaksh
          </span>
        </Link>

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

      <div className="flex items-center gap-4">
        <a href={googleFormUrl} target="_blank" rel="noopener noreferrer">
          <Button 
            variant="outline" 
            className="border-white/20 hover:bg-white/10 hover:text-white text-white/90 rounded-full px-6 transition-all duration-300 backdrop-blur-md cursor-pointer"
          >
            Join Waitlist
          </Button>
        </a>
      </div>
    </motion.nav>
  );
}
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex items-center justify-between max-w-7xl mx-auto w-full backdrop-blur-sm bg-background/50 md:bg-transparent"
    >
      <div className="flex items-center gap-2">
        <Link href="/">
          <span className="font-heading font-bold text-2xl text-white tracking-tight cursor-pointer">
            MyLaksh
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Button 
          variant="outline" 
          className="border-white/20 hover:bg-white/10 hover:text-white text-white/90 rounded-full px-6 transition-all duration-300 backdrop-blur-md"
        >
          Join Waitlist
        </Button>
      </div>
    </motion.nav>
  );
}
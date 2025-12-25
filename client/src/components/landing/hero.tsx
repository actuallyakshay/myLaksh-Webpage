import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles, Users } from "lucide-react";
import { useState, useEffect } from "react";

const ROTATING_TEXTS = [
  "A brain trained on 10,000+ JEE Advanced questions",
  "Diagnoses your conceptual gaps in seconds",
  "Learns your study pattern to predict your score",
  "24/7 Doubt solving in Hinglish"
];

export function Hero() {
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfhR1fWz4gyVfdHgWj1IVjkbF_vqVy8Vks3dbwm7LAK0KP12w/viewform?usp=publish-editor";
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden px-6 pt-24 md:pt-20">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
        {/* Breathing Orb Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative mb-4 flex flex-col items-center gap-4"
        >
          <div className="h-10 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium backdrop-blur-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>{ROTATING_TEXTS[index]}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative">
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5],
                boxShadow: [
                  "0 0 40px 10px rgba(59, 130, 246, 0.3)",
                  "0 0 80px 20px rgba(59, 130, 246, 0.5)",
                  "0 0 40px 10px rgba(59, 130, 246, 0.3)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-blue-600 blur-sm"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="text-white w-12 h-12 opacity-80" />
            </div>
          </div>
        </motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold font-heading tracking-tight leading-[1.1]"
        >
          <span className="text-white">JEE/NEET is hard.</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-300">
            You don't have to do it alone.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed"
        >
          Stop rote memorizing. Start building intuition with an AI that talks like a friend, 
          thinks like a Topper, and guides you like a Bhaiya.
        </motion.p>

        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-full flex flex-col items-center gap-4 mt-6"
        >
            <a href={googleFormUrl} target="_blank" rel="noopener noreferrer">
              <Button 
                  className="h-14 rounded-full px-10 text-lg bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all duration-300 text-white font-medium shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] cursor-pointer"
              >
                  Get Early Access
              </Button>
            </a>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                <Users className="w-4 h-4 text-primary" />
                <span>Join 500+ serious aspirants on the waitlist</span>
            </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}
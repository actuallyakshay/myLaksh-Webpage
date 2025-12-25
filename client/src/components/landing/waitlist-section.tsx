import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Lock, Crown } from "lucide-react";

export function WaitlistSection() {
  const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfhR1fWz4gyVfdHgWj1IVjkbF_vqVy8Vks3dbwm7LAK0KP12w/viewform?usp=publish-editor";

  return (
    <section className="py-12 md:py-24 px-6 relative z-10">
      <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 md:p-16 text-center border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-gradient-to-b from-zinc-900/80 to-black/80">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-8">
            <Crown className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Limited Spots Available</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 text-white">
          Be the First to <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-300">Crack the Code.</span>
        </h2>
        
        <div className="flex flex-col gap-4 max-w-lg mx-auto mb-10 text-muted-foreground text-lg">
            <p className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" /> We are rolling out access to only <span className="text-white font-semibold">100 students/week</span>.
            </p>
            <p>
                Join now to lock in <span className="text-amber-400 font-medium">'Founding Member'</span> status (Lifetime Discount).
            </p>
        </div>

        <div className="w-full flex justify-center">
          <a href={googleFormUrl} target="_blank" rel="noopener noreferrer">
            <Button 
              className="h-14 rounded-full px-10 text-lg bg-white text-black hover:bg-white/90 transition-all duration-300 font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer"
            >
              Get Access
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
}
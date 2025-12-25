import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Lock, Crown } from "lucide-react";

export function WaitlistSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Joined waitlist (Bottom):", email);
    setEmail("");
  };

  return (
    <section className="py-24 px-6 relative z-10">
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

        <form 
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto"
        >
          <Input 
            type="email" 
            placeholder="Enter your email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-12 rounded-full px-6 focus:ring-primary focus:border-primary"
            required
          />
          <Button 
            type="submit" 
            className="h-12 rounded-full px-8 bg-white text-black hover:bg-white/90 transition-all duration-300 font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            Get Access
          </Button>
        </form>

      </div>
    </section>
  );
}
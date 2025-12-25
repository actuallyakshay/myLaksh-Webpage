import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { motion } from "framer-motion";
import { Brain, Heart, Zap } from "lucide-react";

export default function Info() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />
      
      <main className="pt-32 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-20"
          >
            <span className="text-primary font-mono text-sm tracking-wider uppercase mb-2 block">The Philosophy</span>
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8 leading-tight text-white">
              Democratizing Mentorship for the Indian Aspirant
            </h1>
          </motion.div>

          {/* Content Blocks */}
          <div className="space-y-16">
            
            {/* The Crisis */}
            <section>
              <h2 className="text-2xl font-bold font-heading mb-4 text-white">The Silent Crisis</h2>
              <div className="prose prose-invert prose-lg text-muted-foreground">
                <p>
                  Every year, over 2.5 million students enter the high-stakes arena of JEE and NEET. 
                  It is often described as a pilgrimage of intellect, but for the vast majority, 
                  it becomes a tunnel of isolation.
                </p>
                <p className="mt-4">
                  The narrative is dominated by the top 0.1%—the "toppers" on billboards. 
                  But the story of the 99% is one of silent struggle. They sit in classrooms of 150+, 
                  afraid to ask "stupid" questions. They accumulate "backlogs" that haunt their progress.
                </p>
              </div>
            </section>

            {/* The Solution */}
            <section className="grid md:grid-cols-2 gap-8">
               <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                 <Heart className="w-8 h-8 text-secondary mb-4" />
                 <h3 className="text-xl font-bold text-white mb-2">Empathy as an Algorithm</h3>
                 <p className="text-muted-foreground">
                   Standard LLMs are built to be "correct." MyLaksh is built to be "connected." 
                   It detects anxiety through your typing patterns and shifts its tone to reassure you before it teaches you.
                 </p>
               </div>

               <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5">
                 <Brain className="w-8 h-8 text-primary mb-4" />
                 <h3 className="text-xl font-bold text-white mb-2">Deep Diagnostics</h3>
                 <p className="text-muted-foreground">
                   Most apps are band-aids. MyLaksh is a surgeon. It uses a Knowledge Graph to perform 
                   "Root Cause Analysis"—identifying that your Physics struggle is actually a Math gap.
                 </p>
               </div>
            </section>

             {/* The Pedagogy */}
             <section>
              <h2 className="text-2xl font-bold font-heading mb-4 text-white">The 14-Card Pedagogy</h2>
              <div className="glass-card p-8 rounded-2xl border border-white/10">
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-1">
                        <span className="text-xs font-mono text-zinc-500 uppercase">Phase 1</span>
                        <h4 className="text-lg font-bold text-white mt-1">Intuition Builder</h4>
                        <p className="text-sm text-muted-foreground mt-2">Cards 1-3: Real life hooks. Why does this matter?</p>
                    </div>
                    <div className="w-px bg-white/10 hidden md:block" />
                    <div className="flex-1">
                        <span className="text-xs font-mono text-zinc-500 uppercase">Phase 2</span>
                        <h4 className="text-lg font-bold text-white mt-1">The Trap Zone</h4>
                        <p className="text-sm text-muted-foreground mt-2">Cards 4-8: Inoculating you against common misconceptions.</p>
                    </div>
                    <div className="w-px bg-white/10 hidden md:block" />
                    <div className="flex-1">
                        <span className="text-xs font-mono text-zinc-500 uppercase">Phase 3</span>
                        <h4 className="text-lg font-bold text-white mt-1">Rank Deciders</h4>
                        <p className="text-sm text-muted-foreground mt-2">Cards 9-14: High-level application and mastery.</p>
                    </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
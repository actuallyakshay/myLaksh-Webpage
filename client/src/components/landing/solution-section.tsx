import { motion } from "framer-motion";

export function SolutionSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
            MyLaksh understands <br />
            <span className="text-secondary">your mood.</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              Frustrated? It calms you down. 
            </p>
            <p>
              Confused? It breaks it down.
            </p>
            <p>
              An AI that adapts not just to your syllabus, but to your state of mind. 
              Because mental resilience is half the battle in JEE/NEET.
            </p>
          </div>
        </motion.div>

        {/* Visual Content - Sentiment Orb */}
        <div className="relative flex items-center justify-center min-h-[400px]">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              background: [
                "radial-gradient(circle at center, rgba(59, 130, 246, 0.8) 0%, rgba(59, 130, 246, 0) 70%)", // Blue (Focus)
                "radial-gradient(circle at center, rgba(245, 158, 11, 0.8) 0%, rgba(245, 158, 11, 0) 70%)", // Amber (Calm)
                "radial-gradient(circle at center, rgba(59, 130, 246, 0.8) 0%, rgba(59, 130, 246, 0) 70%)"  // Blue (Focus)
              ]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full blur-[60px]"
          />
          
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[300px] h-[300px] border border-white/10 rounded-full skew-y-12 opacity-30" />
            <div className="absolute w-[350px] h-[350px] border border-white/5 rounded-full -skew-x-12 opacity-20" />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50 pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
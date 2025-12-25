import { motion } from "framer-motion";
import { Zap, Activity, Layers } from "lucide-react";

export function SolutionSection() {
  return (
    <section className="py-12 md:py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 md:mb-24"
        >
            <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
            Not just a Bot. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">A Mentor.</span>
            </h2>
        </motion.div>

        <div className="space-y-16 md:space-y-32">
            
            {/* Feature 1: Sentiment Orb */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1 relative z-10"
                >
                    <div className="flex items-center gap-3 mb-4 text-primary">
                        <Activity className="w-6 h-6" />
                        <span className="text-sm font-bold tracking-wider uppercase">The Sentiment Orb</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white">
                        MyLaksh understands your mood.
                    </h3>
                    <div className="space-y-6 text-lg text-muted-foreground">
                        <p>
                        Frustrated? It calms you down. 
                        </p>
                        <p>
                        Confused? It breaks it down.
                        </p>
                        <p>
                        Confident? It challenges you.
                        </p>
                    </div>
                </motion.div>

                <div className="order-1 lg:order-2 relative flex items-center justify-center min-h-[400px]">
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
                </div>
            </div>

            {/* Feature 2: Diagnostic Brain */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                <div className="relative flex items-center justify-center min-h-[300px] glass-card rounded-2xl p-8 border border-white/10">
                    <div className="flex flex-col items-center gap-4 w-full">
                        <div className="flex items-center justify-between w-full max-w-sm">
                            <div className="bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-sm font-mono">
                                Electrostatics Error
                            </div>
                            <div className="h-[1px] flex-1 bg-gradient-to-r from-red-500/30 to-blue-500/30 mx-2 relative">
                                <div className="absolute right-0 -top-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                            </div>
                            <div className="bg-blue-500/20 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-lg text-sm font-mono">
                                Weak Vectors Base
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground mt-4 font-mono">Analysis: Root cause identified in mathematical foundation.</p>
                    </div>
                </div>

                <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
                >
                    <div className="flex items-center gap-3 mb-4 text-primary">
                        <Zap className="w-6 h-6" />
                        <span className="text-sm font-bold tracking-wider uppercase">The Diagnostic Brain</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white">
                        It fixes the gap, not just the sum.
                    </h3>
                    <div className="space-y-6 text-lg text-muted-foreground">
                        <p>
                        Stuck in Physics? MyLaksh knows it's actually your Math that needs fixing.
                        </p>
                        <p>
                        It's not just an algorithm. It's a <strong>brain trained on 10,000+ JEE Advanced questions</strong>.
                        It identifies the conceptual leak and plugs it instantly.
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Feature 3: Micro-Modules */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
                <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1 relative z-10"
                >
                    <div className="flex items-center gap-3 mb-4 text-primary">
                        <Layers className="w-6 h-6" />
                        <span className="text-sm font-bold tracking-wider uppercase">14-Card Micro-Modules</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-white">
                        No boring 2-hour lectures.
                    </h3>
                    <div className="space-y-6 text-lg text-muted-foreground">
                        <p>
                        Master a concept in 14 swipes.
                        </p>
                        <p>
                        From 'Intuition' to 'Rank Decider' in 45 minutes. Efficiency is the new hard work.
                        </p>
                    </div>
                </motion.div>

                <div className="order-1 lg:order-2 relative flex items-center justify-center min-h-[300px]">
                     <div className="relative w-64 h-80">
                        <div className="absolute inset-0 bg-zinc-800 rounded-xl rotate-6 opacity-40 border border-white/10" />
                        <div className="absolute inset-0 bg-zinc-800 rounded-xl rotate-3 opacity-70 border border-white/10" />
                        <div className="absolute inset-0 bg-zinc-900 rounded-xl border border-white/10 p-6 flex flex-col justify-between shadow-2xl">
                            <div>
                                <div className="w-8 h-1 bg-white/20 rounded-full mb-4" />
                                <h4 className="text-xl font-bold text-white mb-2">Rotational Motion</h4>
                                <p className="text-sm text-muted-foreground">Card 3/14: The Torque Intuition</p>
                            </div>
                            <div className="w-full h-32 bg-primary/10 rounded-lg border border-primary/20 flex items-center justify-center">
                                <div className="text-primary text-xs font-mono">Visualize Hinge Point</div>
                            </div>
                        </div>
                     </div>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
}
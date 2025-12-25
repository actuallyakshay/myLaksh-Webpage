import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ExperienceSection() {
  return (
    <section className="py-12 md:py-24 px-6 relative bg-gradient-to-b from-transparent to-black/50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 md:mb-16"
        >
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">See how MyLaksh talks.</h2>
            <p className="text-muted-foreground text-lg">
                No robotic answers. Just pure mentorship.
            </p>
        </motion.div>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/10 max-w-2xl mx-auto">
            <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">MyLaksh Chat v1.0</span>
            </div>
            
            <div className="p-6 space-y-6 min-h-[300px]">
                {/* User Message */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex gap-4 items-start"
                >
                    <Avatar className="w-10 h-10 border border-white/10">
                        <AvatarFallback className="bg-zinc-800 text-zinc-400">You</AvatarFallback>
                    </Avatar>
                    <div className="bg-zinc-800/50 rounded-2xl rounded-tl-none px-6 py-4 border border-white/5 text-zinc-200">
                        I don't get Rotational Motion. It's too confusing.
                    </div>
                </motion.div>

                {/* MyLaksh Message */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="flex gap-4 items-start flex-row-reverse"
                >
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                            <span className="text-white font-bold text-xs">AI</span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                    </div>
                    <div className="bg-primary/10 rounded-2xl rounded-tr-none px-6 py-4 border border-primary/20 text-zinc-100 max-w-lg">
                        <p className="leading-relaxed">
                            <span className="font-semibold text-primary">Bhaari topic hai, I know!</span> 😅 
                            <br /><br />
                            But think of it like opening a heavy door. Handle door ke hinges se door kyun hota hai? 
                            <br /><br />
                            Wahi <span className="text-amber-400 font-medium">torque</span> hai. Let's visualize it step by step. Ready?
                        </p>
                    </div>
                </motion.div>
            </div>
            
            <div className="p-4 border-t border-white/5 bg-white/5">
                <div className="h-10 rounded-full bg-black/20 border border-white/5 flex items-center px-4 text-muted-foreground text-sm">
                    Type a message...
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
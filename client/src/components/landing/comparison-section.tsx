import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const features = [
  { name: "Availability", traditional: "24/7", human: "Limited Hours", mylaksh: "24/7" },
  { name: "Tone", traditional: "Robotic / Text-only", human: "Empathetic", mylaksh: "Empathetic (Hinglish)" },
  { name: "Memory", traditional: "Forgets previous doubts", human: "Remembers Weaknesses", mylaksh: "Tracks Full History" },
  { name: "Method", traditional: "Gives Answer instantly", human: "Explains Logic", mylaksh: "Builds Intuition" },
  { name: "Cost", traditional: "Low", human: "Very High", mylaksh: "Affordable" }
];

export function ComparisonSection() {
  return (
    <section className="py-12 md:py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">Why MyLaksh Wins</h2>
          <p className="text-muted-foreground text-lg">
            See how we stack up against the alternatives.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-2xl overflow-hidden border border-white/10"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="p-6 text-sm font-medium text-muted-foreground uppercase tracking-wider">Feature</th>
                  <th className="p-6 text-sm font-medium text-muted-foreground uppercase tracking-wider">Typical Doubt App</th>
                  <th className="p-6 text-sm font-medium text-muted-foreground uppercase tracking-wider">Private Human Tutor</th>
                  <th className="p-6 text-sm font-bold text-primary uppercase tracking-wider bg-primary/5">MyLaksh (AI Senior)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {features.map((feature, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-colors">
                    <td className="p-6 font-medium text-white">{feature.name}</td>
                    
                    <td className="p-6 text-zinc-400">
                        {feature.traditional}
                    </td>
                    
                    <td className="p-6 text-zinc-400">
                        {feature.human}
                    </td>
                    
                    <td className="p-6 font-bold text-white bg-primary/5 border-l border-primary/10 relative">
                        {feature.mylaksh}
                        <div className="absolute inset-y-0 left-0 w-[2px] bg-primary/50" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
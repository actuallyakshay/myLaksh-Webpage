import { motion } from "framer-motion";
import { BrainCircuit, AlertTriangle, BookOpen } from "lucide-react";

const cards = [
  {
    icon: BrainCircuit,
    title: "The Doubt Void",
    description: "You study at 11 PM. You get stuck. You google it. You get a generic video. You still don't understand why."
  },
  {
    icon: AlertTriangle,
    title: "The Trap Questions",
    description: "You solve easy questions and feel happy. Exam day comes, and tricky questions crush you."
  },
  {
    icon: BookOpen,
    title: "Robot Teachers",
    description: "Apps give answers. They don't tell you that your Calculus is weak, which is why you can't solve Physics."
  }
];

export function ProblemSection() {
  return (
    <section className="py-12 md:py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">Why does 99% of effort go to waste?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The traditional way involves struggle. The new way involves strategy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass-card p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors duration-500 group"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                <card.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-500" />
              </div>
              <h3 className="text-xl font-bold font-heading mb-4 text-white">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
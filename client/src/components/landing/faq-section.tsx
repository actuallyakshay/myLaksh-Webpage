import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is this just another ChatGPT wrapper?",
    answer: "No. Standard AI models are built to be 'correct'. MyLaksh is built to be 'connected'. We use a proprietary Knowledge Graph to perform Root Cause Analysis—meaning if you fail in Electrostatics, we know it might be because your Vector Calculus is weak, and we fix that first."
  },
  {
    question: "Does it actually understand 'Hinglish'?",
    answer: "Yes, fully. The 'Bhaiya' tone is fine-tuned to speak your natural language. It avoids corporate jargon and uses encouraging nudges like 'Arre champ', 'Yahan galti hoti hai', and 'Trust me' to build psychological safety."
  },
  {
    question: "What is the 'Sentiment Orb'?",
    answer: "MyLaksh doesn't just process queries; it processes mood. If you're typing frantically or seem frustrated, the Orb shifts color (e.g., to a calming Amber) and the AI switches to empathetic reassurance ('Relax, deep breath') before teaching."
  },
  {
    question: "How does the '14-Card Micro-Module' work?",
    answer: "We respect your time. Instead of boring 2-hour lectures, we break concepts into 14 swipeable cards. Cards 1-3 build intuition, 4-8 take you through the 'Trap Zone' of common misconceptions, and 9-14 are Rank Deciders. Mastery in 45 minutes."
  },
  {
    question: "Is this for JEE or NEET?",
    answer: "Both. MyLaksh's Diagnostic Brain is trained on the entire syllabus for both streams. Whether it's Biology rote memorization or complex Physics numericals, we've got you covered."
  },
  {
    question: "Will it solve my specific homework questions?",
    answer: "Yes, but not like a typical solver app. It won't just dump the answer. It acts like a senior sitting next to you—guiding you hint by hint, explaining the 'why', and ensuring you never make that mistake again."
  }
];

export function FAQSection() {
  return (
    <section className="py-24 px-6 relative z-10 bg-black/20">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4 text-white">Common Questions</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about your new AI Senior.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 md:p-8 border border-white/5"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-white/10 last:border-0">
                <AccordionTrigger className="text-left text-white hover:text-primary transition-colors text-lg font-medium py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
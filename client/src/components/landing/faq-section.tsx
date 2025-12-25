import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How is MyLaksh different from other doubt-solving apps?",
    answer: "Unlike standard doubt-solving apps that just give you an answer, MyLaksh acts as your personal AI mentor. It uses a unique 'Sentiment Orb' to detect if you are stressed or confused and explains concepts in Hinglish (Hindi + English), just like a senior from IIT or AIIMS would."
  },
  {
    question: "Can MyLaksh help me with JEE Mains and NEET preparation?",
    answer: "Yes. MyLaksh is trained specifically on the JEE Mains, JEE Advanced, and NEET syllabus. It covers Physics, Chemistry, Mathematics, and Biology, helping you identify conceptual gaps and clear backlogs effectively."
  },
  {
    question: "Is this a free AI tutor for JEE?",
    answer: "We are currently in the Early Access phase. By joining the waitlist, you get a chance to become a Founding Member and access India's most advanced AI for education before the public launch."
  },
  {
    question: "Does it work for Class 11 and Class 12 students?",
    answer: "Absolutely. Whether you are in Class 11 struggling with mechanics, or a Class 12 student revising for boards and competitive exams, MyLaksh adapts the difficulty level to your needs."
  },
  {
    question: "How does the '14-Card Micro-Module' work?",
    answer: "We respect your time. Instead of boring 2-hour lectures, we break concepts into 14 swipeable cards. Cards 1-3 build intuition, 4-8 take you through the 'Trap Zone' of common misconceptions, and 9-14 are Rank Deciders. Mastery in 45 minutes."
  },
  {
    question: "Is this just another ChatGPT wrapper?",
    answer: "No. Standard AI models are built to be 'correct'. MyLaksh is built to be 'connected'. We use a proprietary Knowledge Graph to perform Root Cause Analysis—meaning if you fail in Electrostatics, we know it might be because your Vector Calculus is weak, and we fix that first."
  }
];

export function FAQSection() {
  return (
    <section className="py-12 md:py-24 px-6 relative z-10 bg-black/20">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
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
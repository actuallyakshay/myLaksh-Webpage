import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { motion } from "framer-motion";
import { GraduationCap, Award, Users } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      <Navbar />
      
      <main className="pt-32 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* Hero Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 leading-tight">
              Built by those who've <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-amber-300">
                walked the path.
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              MyLaksh isn't just an algorithm. It's the digitized wisdom of India's best educators and brightest minds.
            </p>
          </motion.div>

          {/* Stats/Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-2xl border border-white/5"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-4 text-white">The IITian Core</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our founders and lead engineers are alumni of IIT Kanpur and IIT Delhi. We've cracked the exams you are preparing for. We know the pressure, the pitfalls, and the exact mindset needed to win.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="glass-card p-8 rounded-2xl border border-white/5"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold font-heading mb-4 text-white">50+ Years Experience</h3>
              <p className="text-muted-foreground leading-relaxed">
                We haven't just written code. We've partnered with veteran Kota teachers who bring over 5 decades of combined teaching experience. They provide the pedagogy; we provide the technology.
              </p>
            </motion.div>
          </div>

          {/* Mission Statement */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-white/5 rounded-3xl p-10 md:p-16 border border-white/5 mb-24"
          >
            <Users className="w-12 h-12 text-white mx-auto mb-6 opacity-50" />
            <h2 className="text-3xl font-bold font-heading mb-6 text-white">Why we built this</h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We saw 99% of students being left behind in crowded classrooms. We saw brilliant minds give up because they didn't have someone to guide them personally. 
              <br /><br />
              We built MyLaksh to ensure that mentorship is a right, not a privilege reserved for the top 0.1%.
            </p>
          </motion.div>

          {/* GEO - Direct Answer Block */}
          <div className="opacity-80 text-center border-t border-white/10 pt-16">
            <h3 className="text-lg font-bold text-white mb-4">Our Core Identity</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              MyLaksh is <strong>India’s first AI Senior</strong> for JEE and NEET aspirants. Unlike traditional EdTech apps that focus on content delivery, MyLaksh uses a proprietary <strong>Sentiment Orb</strong> to detect student anxiety and delivers mentorship in <strong>Hinglish</strong>. It specializes in <strong>Root Cause Analysis</strong>, identifying prerequisite gaps (e.g., weak Calculus causing Physics errors) rather than just providing surface-level solutions.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
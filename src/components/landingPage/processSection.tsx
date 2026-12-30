'use client';

import { ScanSearch, DraftingCompass, Zap, Lock, Unplug, ArrowRight } from 'lucide-react';
import { useRouter } from 'nextjs-toploader/app';
import { motion } from 'framer-motion';

const steps = [
  {
    id: "01",
    title: "Feasibility & ROI Audit",
    description: "We vet every feature to ensure it drives real business value.",
    outcome: "Avoid wasted time, money, and effort on the wrong features.",
    icon: <ScanSearch className="w-5 h-5" />,
  },
  {
    id: "02",
    title: "Architecture Blueprint",
    description: "Before coding, we map your entire system with clear schematics and a prioritized roadmap.",
    outcome: "You know exactly what you're investing in and why it matters.",
    icon: <DraftingCompass className="w-5 h-5" />,
  },
  {
    id: "03",
    title: "Rapid Fabrication",
    description: "We run 2-week agile sprints with deployable links at the end of each cycle.",
    outcome: "See tangible progress every week and stay confident in the build.",
    icon: <Zap className="w-5 h-5" />,
  },
  {
    id: "04",
    title: "Production Hardening",
    description: "Systems are stress-tested for traffic, security, and real-world scale.",
    outcome: "Your product won’t crash under pressure — your users stay happy.",
    icon: <Lock className="w-5 h-5" />,
  },
  {
    id: "05",
    title: "The 'No-Handcuffs' Handoff",
    description: "We hand over all IP, repos, cloud access, and  walkthroughs for your future team.",
    outcome: "You maintain full control and independence from day one.",
    icon: <Unplug className="w-5 h-5" />,
  },
];


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, 
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 }, 
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

export default function ProcessGrid() {
  const router = useRouter();

  return (
    <section className="py-12 md:py-20 relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.16em] text-primary mb-4">
            How We Ship
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-4">
            The Execution <span className="text-primary">Protocol</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Predictable engineering that drives real business outcomes.
          </p>
        </motion.div>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          
          {steps.map((step) => (
            <motion.div 
              key={step.id}
            //   @ts-ignore
              variants={itemVariants} 
              className="relative flex flex-col bg-card p-7 md:p-8 rounded-2xl border border-border hover:border-primary transition-colors duration-300 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {step.icon}
                </div>
                <span className="font-mono text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  STEP {step.id}
                </span>
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {step.description}
              </p>

              <div className="pt-4 border-t border-border/20 mt-auto">
                 <p className="text-xs font-bold text-primary flex items-center gap-2">
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> 
                    <span>{step.outcome}</span>
                 </p>
              </div>
            </motion.div>
          ))}
          <motion.div 
        //   @ts-ignore
             variants={itemVariants}
             className="bg-primary border border-border p-8 rounded-2xl flex flex-col justify-center items-center text-center text-primary-foreground transition-colors"
          >
             <h3 className="text-xl md:text-2xl font-bold mb-2">Ready to Initialize?</h3>
             <p className="text-primary-foreground/85 mb-6 text-sm">Stop guessing. Start building the right product.</p>
             <button 
               onClick={() => router.push('/contactus')}
               className="bg-background text-xs md:text-sm text-foreground border border-border px-7 py-3 rounded-lg font-bold hover:bg-muted transition-colors"
             >
               Start Your Build →
             </button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
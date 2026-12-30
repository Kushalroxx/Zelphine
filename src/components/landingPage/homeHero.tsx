import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui'
import { useRouter } from 'nextjs-toploader/app';
import Link from 'next/link';

const expertiseBadges = [
  "Modern Technology",
  "AI Data Pipelines",
  "Cloud Deployment",
  "Transparent Pricing",
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      ease: "easeOut"
    }
  }
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export default function HomeHero() {
  const router = useRouter();

  return (
    <>
      <div className='relative h-full flex items-center justify-center'>
        <motion.section
          className="relative flex flex-col justify-center items-center z-10 text-center px-4 pt-8 md:pt-28 mt-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="flex flex-col justify-center items-center"
            variants={itemVariants}
          >
            <div id="title" className="max-w-6xl">
              <div className="flex justify-center mb-5 md:mb-6">
                <Link 
                  href="/pricing" 
                  className="group relative inline-flex items-center gap-2.5 px-3.5 md:px-4 py-1.5 rounded-lg bg-card border border-border hover:border-primary transition-colors duration-200"
                >
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />

                  <span className="font-mono text-[10px] md:text-xs font-semibold text-foreground">
                    Engineering Sprints Start at ₹10,000
                  </span>

                  <svg className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              <h1 className="text-[36px] md:text-6xl lg:text-7xl font-black tracking-tight md:leading-[1.03] leading-[1.12] text-foreground">
               <span className="text-primary">Engineering</span> Modern<br /> Web Platforms &amp; AI Systems 
              </h1>
            </div>
            <div className="mt-6 md:mt-8 max-w-[46rem]">
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed">
                We engineer custom SaaS platforms, AI applications, and secure production backends. If a feature won&apos;t create value, we&apos;ll tell you before you spend money.
              </p>
            </div>
            <div className="flex flex-col justify-center sm:flex-row gap-3 md:gap-4 pt-8 md:pt-10 w-full">
              <Button
                onClick={() => router.push("/contactus")}
                className="h-12 px-8 text-xs md:text-sm font-bold text-primary-foreground bg-primary hover:bg-primary/90 transition-colors rounded-lg"
              >
                Speak With an Engineer
              </Button>
              <Button
                onClick={() => router.push("/showcase")}
                className="h-12 px-8 text-xs md:text-sm font-bold bg-card text-foreground border border-border hover:bg-muted transition-colors rounded-lg"
              >
                Explore Case Studies
              </Button>
            </div>

<div className="mt-10 md:mt-12 flex flex-wrap justify-center items-center gap-x-6 gap-y-2.5 w-full max-w-4xl mx-auto px-4 border-t border-border/20 pt-5">
  {expertiseBadges.map((badge, idx) => (
    <div
      key={badge}
      className="inline-flex items-center gap-2 font-mono text-[10px] md:text-xs font-semibold uppercase tracking-wider text-muted-foreground"
    >
      <span className="text-primary" aria-hidden="true">0{idx + 1}</span>
      <span>{badge}</span>
    </div>
  ))}
</div>
          </motion.div>
        </motion.section>
      </div>
    </>
  )
}
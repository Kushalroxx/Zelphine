"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui";
import { ArrowRight } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

export default function ShowCaseHero() {
  const router = useRouter();

  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 px-6 max-w-7xl mx-auto flex items-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="max-w-3xl z-10"
      >
        <motion.div
          variants={fadeUp as any}
          className="mb-4 md:mb-6 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <p className="font-mono text-primary text-[10px] md:text-xs font-bold uppercase tracking-[0.16em]">
            Interactive Website Concepts
          </p>
        </motion.div>

        <motion.h1
          variants={fadeUp as any}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-[5rem] font-black tracking-tighter mb-4 md:mb-6 leading-[1.04] text-balance"
        >
          See what your <span className="text-primary">website </span>could become.
        </motion.h1>

        <motion.p
          variants={fadeUp as any}
          className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-normal max-w-2xl text-balance mb-8 md:mb-10"
        >
          Explore interactive website concepts built for businesses in fitness,
          wellness and beyond. Experience the layouts, navigation and details
          that turn a digital presence into a better customer experience.
        </motion.p>

        <motion.div
          variants={fadeUp as any}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button
            onClick={() => router.push("/contactus")}
            size="lg"
            className="rounded-lg font-bold px-7 h-12 text-sm bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
          >
            Build Your Website
            <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
          </Button>

          <Button
            onClick={() => router.push("/services")}
            variant="outline"
            size="lg"
            className="rounded-lg font-bold px-7 h-12 text-sm border-border bg-card hover:bg-muted w-full sm:w-auto"
          >
            Explore Our Services
          </Button>
        </motion.div>
        <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 w-72 space-y-4 pointer-events-none"
      >
        <div className="bg-card border border-border shadow-2xl rounded-2xl p-4 transform rotate-6 animate-pulse-slow">
          <div className="h-2 w-1/3 bg-primary/20 rounded mb-4" />
          <div className="h-8 w-full bg-muted rounded-md mb-2" />
          <div className="h-8 w-full bg-muted rounded-md" />
        </div>
        <div className="bg-card border border-border shadow-2xl rounded-2xl p-4 transform -rotate-3 -translate-x-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20" />
            <div className="h-2 w-24 bg-muted-foreground/30 rounded" />
          </div>
        </div>
      </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import React from "react";
import { Button } from "../ui";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "nextjs-toploader/app";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ShowcaseCTA() {
  const router = useRouter();

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeUp as any}
      className="px-6 mt-24 md:mt-32 mb-16 md:mb-20 max-w-5xl mx-auto text-center"
    >
      <div className="bg-card rounded-2xl p-8 sm:p-12 md:p-16 border border-border relative overflow-hidden">
        <p className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.16em] text-primary mb-4">
          Build Together
        </p>

        <h2 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 tracking-tight text-balance text-foreground">
          Have an idea for your{" "}
          <span className="text-primary">next website?</span>
        </h2>

        <p className="text-muted-foreground mb-8 md:mb-10 max-w-2xl mx-auto text-base md:text-lg leading-relaxed text-balance">
          Whether you need a business website, an online presence for your
          brand, or a custom digital experience, let&apos;s discuss what you want
          to build.
        </p>

        <Button
          onClick={() => router.push("/contactus")}
          size="lg"
          className="rounded-lg font-bold text-sm md:text-base px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Let&apos;s Discuss Your Project
          <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" aria-hidden="true" />
        </Button>
      </div>
    </motion.section>
  );
}

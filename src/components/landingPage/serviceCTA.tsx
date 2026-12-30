"use client"
import React from 'react'
import { Button } from '../ui' 
import Link from 'next/link'
import { useRouter } from 'nextjs-toploader/app' 
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

export default function ServiceCTA() {
  const router = useRouter()
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeUp as any}
      className="mt-24 md:mt-32 mb-20 max-w-5xl mx-auto text-center"
    >
      <div className="bg-card rounded-2xl p-10 md:p-16 border border-border relative overflow-hidden flex flex-col justify-center items-center">
        <p className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.16em] text-primary mb-4">
          Start a Conversation
        </p>
        <h2 className='text-2xl md:text-5xl font-black tracking-tight max-w-3xl text-foreground'>
          Ready to Build the Right <span className='text-primary'>Product?</span>
        </h2>
        <div>
          <p className='text-muted-foreground mt-4 md:mt-6 whitespace-normal text-sm md:text-lg max-w-2xl leading-relaxed'>
            Tell us what you&apos;re building — or the problem you&apos;re trying to solve. We&apos;ll recommend the right technical approach, estimate the investment, and deliver production-ready software built for long-term growth.
          </p>
        </div>
        <div className='flex items-center gap-4 mt-8 md:mt-10'>
          <Button 
            onClick={() => router.push("/contactus")} 
            className='py-4 md:py-6 px-6 md:px-8 md:text-base text-xs font-bold group transition-colors bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg'
          >
            Discuss Your Project
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        <span className='font-mono text-[10px] md:text-xs mt-5 text-muted-foreground'>Free project discussion · No obligation · Transparent pricing</span>
      </div>
    </motion.section>
  )
}

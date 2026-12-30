"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { 
  Laptop, Bot, ShieldCheck, PlusSquare, 
  ArrowRight, FileText 
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from 'next/link'
import { Button } from '@/components/ui'
import {
  includedGuarantees,
  webDevelopment,
  addOns,
  aiAutomation,
  maintenanceSupport,
} from "./pricingData"

// Reusable Pricing Category Component
const PricingCategory = ({ title, icon: Icon, data }: { title: string; icon: any; data: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5 }}
    className="mb-20"
  >
    <div className="flex items-center gap-3 mb-8 border-b border-border pb-4">
      <div className="p-2.5 bg-primary/10 text-primary rounded-xl">
        <Icon className="w-6 h-6" />
      </div>
      <h2 className="text-xl md:text-3xl font-bold text-foreground tracking-tight">{title}</h2>
    </div>

    <Accordion type="multiple" className="w-full space-y-4">
      {data.map((item: any) => {
        // Special render for Enterprise without an Accordion
        if (item.isEnterprise) {
          return (
            <div key={item.id} className="border border-border bg-card rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                <div className="inline-block bg-muted/50 text-muted-foreground text-xs font-medium pl-6 py-2 rounded-full">
                  <span className="font-bold text-foreground">Best for:</span> {item.bestFor}
                </div>
              </div>
              <div className="shrink-0 text-left md:text-right w-full md:w-auto border-t md:border-t-0 border-border pt-4 md:pt-0">
                <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Starting From</div>
                <div className="text-lg md:text-xl font-black text-primary mb-2">{item.indicativeTotal}</div>
                <p className="text-xs text-muted-foreground max-w-[200px] ml-auto">
                  Projects at this scale require a technical discovery workshop before estimation.
                </p>
              </div>
            </div>
          );
        }

        // Standard Accordion Render
        return (
          <AccordionItem 
            key={item.id} 
            value={item.id} 
            className="border border-border bg-card rounded-2xl px-4 md:px-6 shadow-sm overflow-hidden"
          >
            <AccordionTrigger className="hover:no-underline py-6 data-[state=open]:border-b data-[state=open]:border-border/50">
              <div className="flex flex-col md:flex-row justify-between w-full text-left gap-6">
                
                {/* Left Side: Info */}
                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 font-normal leading-relaxed">{item.description}</p>
                  <div className="inline-block bg-muted/50 text-muted-foreground text-xs font-medium pl-3 pr-2 py-2 rounded-2xl">
                    <span className="font-bold text-foreground">Best for:</span> {item.bestFor}
                  </div>
                </div>

                {/* Right Side: Price & Time */}
                <div className="shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 md:gap-2 border-t md:border-t-0 border-border/50 pt-4 md:pt-0 mt-2 md:mt-0">
                  <div className="text-left md:text-right">
                    <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Indicative Investment</div>
                    <div className="text-lg md:text-xl font-black text-primary">{item.indicativeTotal}</div>
                  </div>
                  <div className="hidden md:block w-px h-6 bg-border mx-2"></div> {/* Divider for mobile */}
                  <div className="text-left md:text-right">
                    <div className="text-[8px] md:text-xs uppercase font-bold text-muted-foreground mb-1">Typical Timeline</div>
                    <div className="text-xs md:text-sm font-bold text-foreground">{item.timeline}</div>
                  </div>
                </div>

              </div>
            </AccordionTrigger>

            <AccordionContent className="pt-6 pb-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {item.sections.map((section: any, idx: number) => (
                  <div key={idx}>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4 border-b border-border/50 pb-2">
                      {section.name}
                    </h4>
                    <ul className="space-y-2">
                      {section.items.map((sub: any, sIdx: number) => (
                        <li key={sIdx} className="flex items-start justify-between gap-4 p-2.5 rounded-xl hover:bg-muted/50 transition-colors">
                          <div>
                            <div className="text-sm font-semibold text-foreground">{sub.name}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{sub.desc}</div>
                          </div>
                          <div className="text-sm font-bold text-foreground shrink-0 mt-0.5 whitespace-nowrap">{sub.price}</div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* In-Accordion CTA */}
              <div className="bg-muted/30 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-border/50">
                <div>
                  <h4 className="text-sm font-bold text-foreground">Not sure which components apply to your project?</h4>
                  <p className="text-xs text-muted-foreground mt-1">We'll recommend only what's necessary during discovery.</p>
                </div>
                <Link href="/contactus" className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center justify-center gap-2">
                  Discuss Your Project <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  </motion.div>
);

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background pt-12 md:pt-20 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero */}
       <div className="mb-16 pt-8 max-w-3xl">          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <div className="flex items-center gap-3 mb-4 md:mb-6">
                <span className="h-px w-8 bg-primary" aria-hidden="true"></span>
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase font-bold text-primary">
                  Transparent Pricing
                </p>
            </div>
            <h1 className="text-[36px] md:text-5xl lg:text-6xl font-black text-foreground mb-6 tracking-tight leading-tight">
              Transparent Pricing. <br className="hidden sm:block"/>
              <span className="text-primary">
                Built Around Scope, Not Surprises.
              </span>
            </h1>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl">
              Every software project is different. Instead of hiding behind &quot;Contact Us for Pricing,&quot; we break down the major components that influence cost, so you understand exactly where your investment goes before we ever schedule a call.
            </p>
          </motion.div>
        </div>

        {/* Included in Every Project - Re-engineered to a 3-column horizontal grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-border flex-1 max-w-[100px]"></div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground text-center">
              Included in Every Engagement
            </h3>
            <div className="h-px bg-border flex-1 max-w-[100px]"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {includedGuarantees.map((item, i) => (
              <div key={i} className="bg-card border border-border/60 hover:border-primary/30 rounded-2xl p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-all duration-300">
                <div className="p-2.5 bg-primary/10 rounded-lg shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground leading-tight mb-1.5">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-primary/5 border border-primary/20 rounded-2xl p-6 md:p-8 mb-20 max-w-4xl mx-auto flex flex-col md:flex-row items-start gap-6 shadow-sm"
        >
          <div className="p-3 bg-background rounded-xl border border-primary/20 shrink-0">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-widest mb-2">How to read this reference</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              These are typical investment ranges based on our previous engineering builds. Final pricing strictly depends on functional complexity, third-party integrations, and infrastructure scale. During discovery, we will recommend <strong>only</strong> the components your architecture actually requires.
            </p>
          </div>
        </motion.div>

        {/* Categories rendering via Shadcn Accordion */}
        <PricingCategory title="Web Development" icon={Laptop} data={webDevelopment} />
        <PricingCategory title="Add-Ons & Essentials" icon={PlusSquare} data={addOns} />
        <PricingCategory title="AI & Automation" icon={Bot} data={aiAutomation} />
        <PricingCategory title="Maintenance & Support" icon={ShieldCheck} data={maintenanceSupport} />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-24 md:mt-28 relative overflow-hidden rounded-2xl bg-card border border-border p-8 md:p-16 text-center"
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-xl mb-6 border border-primary/20">
              <Laptop className="w-6 h-6 text-primary" aria-hidden="true" />
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 tracking-tight leading-tight">
              Ready to scope your <br className="hidden sm:block"/> next <span className='text-primary'>project?</span>
            </h2>
            
            <p className="text-base md:text-lg text-muted-foreground mb-10 leading-relaxed">
              Skip the guesswork. Let’s sit down, review your technical requirements, and architect a precise roadmap with exact timelines and transparent costs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-xs md:text-sm font-bold px-8 py-4 md:py-5 rounded-lg group" 
                asChild
              >
                <Link href="/contactus">
                  Request Engineering Proposal
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto text-xs md:text-sm font-bold px-8 py-4 md:py-5 rounded-lg border-border hover:bg-muted" 
                asChild
              >
                <Link href="/case-studies">
                  Review Our Case Studies
                </Link>
              </Button>
            </div>
            
            <p className="mt-8 font-mono text-[10px] md:text-xs text-muted-foreground font-medium uppercase tracking-widest">
              No commitment required · NDAs available
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
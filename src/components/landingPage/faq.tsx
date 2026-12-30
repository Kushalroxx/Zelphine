import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui"
import InViewAnimation from '../majorUi/inViewAnimation'
import { faqData } from './faqData'

export default function Faq() {
  return (
    <section aria-labelledby="faq-heading">
      <div className="text-center mt-20 mb-12 md:mb-16">
        <InViewAnimation>
          <div>
            <p className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.16em] text-primary mb-4">
              Common Questions
            </p>
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-black tracking-tight mb-6 text-foreground">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
          </div>
        </InViewAnimation>
      </div>
      <InViewAnimation>
        <Accordion className='max-w-2xl mx-auto px-2 rounded-2xl border border-border bg-card overflow-hidden' type="multiple" defaultValue={["item-1"]}>
          {faqData.map((item, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`} className="border-border/20 last:border-b-0">
              <AccordionTrigger style={{ textDecoration: "none" }} className='text-foreground font-bold hover:bg-muted/60 px-5 text-left'>
                {item.question}
              </AccordionTrigger>
              <AccordionContent className='px-5 text-muted-foreground leading-relaxed'>
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </InViewAnimation>
    </section>
  )
}

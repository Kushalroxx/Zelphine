import React from 'react';
import InViewAnimation from '../majorUi/inViewAnimation';
import { motion } from 'framer-motion';
import ZelphineHeroBridge from './ZelphineHeroBridge';

export default function ZelphineProcessAnimation() {
  return (
    <div className="w-full select-none px-3">
      <div className="relative z-50 flex justify-center -mt-8 md:-mt-16">
        <InViewAnimation className="relative z-10 flex justify-center w-full max-w-[65.2rem]">
          {/* Clean container matching Zelphine border system */}
          <div className="relative w-full bg-card rounded-2xl border border-border overflow-hidden flex flex-col font-sans pt-5 shadow-sm">
            {/* Core Presentation Layer */}
            <div className="relative z-10 w-full">
              <ZelphineHeroBridge />
            </div>
          </div>
        </InViewAnimation>
      </div>

      <div className="mx-4 mt-12 md:mt-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="h-px mx-auto max-w-5xl bg-border/20"
        />
      </div>
    </div>
  );
}

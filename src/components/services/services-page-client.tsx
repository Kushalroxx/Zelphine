"use client";

import { MotionConfig } from "framer-motion";
import { ServicesHero } from "./ServicesHero";
import { ServiceCatalogue } from "./ServiceCatalogue";
import { CollaborationModels } from "./CollaborationModels";
import { DeliveryProcess } from "./DeliveryProcess";
import { ServicesSelectedWork } from "./ServicesSelectedWork";
import { DeliveryStandards } from "./DeliveryStandards";
import { ServicesFaq } from "./ServicesFaq";
import { ServicesClosingCTA } from "./ServicesClosingCTA";

export function ServicesPageClient() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background text-foreground">
        <ServicesHero />
        <ServiceCatalogue />
        <CollaborationModels />
        <DeliveryProcess />
        <ServicesSelectedWork />
        <DeliveryStandards />
        <ServicesFaq />
        <ServicesClosingCTA />
      </main>
    </MotionConfig>
  );
}

export default ServicesPageClient;

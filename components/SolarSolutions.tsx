"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Sun, Zap, Battery, Droplet } from "lucide-react";

const solarSolutions = [
  {
    id: 1,
    name: "Solar Panels",
    description: "High-efficiency solar panels to power your irrigation systems, farms, and homes",
    icon: Sun,
    placeholder: "[Image – Solar panels]",
  },
  {
    id: 2,
    name: "Inverters",
    description: "Reliable inverters for converting solar energy to usable power",
    icon: Zap,
    placeholder: "[Image – Inverters]",
  },
  {
    id: 3,
    name: "Batteries & Backup Systems",
    description: "Energy storage solutions for continuous power supply day and night",
    icon: Battery,
    placeholder: "[Image – Batteries]",
  },
  {
    id: 4,
    name: "Solar Water Pumping Units",
    description: "Complete solar-powered pumping systems for sustainable irrigation",
    icon: Droplet,
    placeholder: "[Image – Solar water pump]",
  },
];

export default function SolarSolutions() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-parchment to-parchment-dark relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Solar & Power Solutions
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Sustainable energy solutions that power irrigation systems, farms, homes, and commercial setups
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {solarSolutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.id}
                className="ornate-card group cursor-pointer"
                variants={staggerItem}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-2 group-hover:bg-secondary/30 transition-colors">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="font-display text-xl font-600 text-primary-dark">
                    {solution.name}
                  </h3>
                  <p className="font-body text-sm text-primary/70 flex-grow">
                    {solution.description}
                  </p>
                  <div className="w-full h-32 bg-parchment-dark rounded flex items-center justify-center text-xs text-primary/50 mb-4">
                    {solution.placeholder}
                  </div>
                  <button className="btn-secondary w-full text-sm">
                    Learn More
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}



"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Users, Map, Package, Clock } from "lucide-react";

const features = [
  {
    id: 1,
    name: "Expert Farm-Based Advice",
    description: "Our team brings real-world farming experience to every consultation",
    icon: Users,
  },
  {
    id: 2,
    name: "Zimbabwe-Focused Solutions",
    description: "Products and services specifically designed for Zimbabwe's unique agricultural conditions",
    icon: Map,
  },
  {
    id: 3,
    name: "End-to-End Service: Pump to Panel",
    description: "Complete solutions from water source to power supply, all in one place",
    icon: Package,
  },
  {
    id: 4,
    name: "Fast Support & Maintenance",
    description: "Quick response times and reliable maintenance to keep your systems running",
    icon: Clock,
  },
];

export default function WhyChoose() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-parchment relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Why Choose Manase Utilities
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Your trusted partner for irrigation and solar solutions in Zimbabwe
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                className="ornate-card text-center"
                variants={staggerItem}
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-600 text-primary-dark">
                    {feature.name}
                  </h3>
                  <p className="font-body text-sm text-primary/70">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}



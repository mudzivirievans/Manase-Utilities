"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Calendar, FileText, Wrench, GraduationCap } from "lucide-react";

const steps = [
  {
    id: 1,
    name: "Book Site Visit",
    description: "Schedule a consultation at your location",
    icon: Calendar,
  },
  {
    id: 2,
    name: "System Design & Quotation",
    description: "Receive a custom design and detailed quote",
    icon: FileText,
  },
  {
    id: 3,
    name: "Professional Installation",
    description: "Expert installation by our certified team",
    icon: Wrench,
  },
  {
    id: 4,
    name: "Training & Ongoing Support",
    description: "Learn to operate and maintain your system",
    icon: GraduationCap,
  },
];

export default function Process() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-parchment to-parchment-dark relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Our Process
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Simple steps to transform your irrigation and power needs
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-20" />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  className="flex flex-col items-center text-center"
                  variants={staggerItem}
                >
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg border-4 border-parchment">
                      <Icon className="w-12 h-12 text-secondary" />
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 left-full w-full h-1 bg-gradient-to-r from-secondary/50 to-transparent transform -translate-y-1/2" />
                    )}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary-dark font-bold text-sm">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-600 text-primary-dark mb-2">
                    {step.name}
                  </h3>
                  <p className="font-body text-sm text-primary/70">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}



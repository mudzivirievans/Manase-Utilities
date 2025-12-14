"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Droplet, Workflow, Filter, Sprout, Waves, Wind } from "lucide-react";

const irrigationProducts = [
  {
    id: 1,
    name: "Water Pumps",
    description: "High-performance pumps for efficient water distribution across your farm",
    icon: Droplet,
    placeholder: "[Image – Water pump]",
  },
  {
    id: 2,
    name: "Pipes & Fittings",
    description: "Durable piping systems and quality fittings for reliable irrigation networks",
    icon: Workflow,
    placeholder: "[Image – Pipes & fittings]",
  },
  {
    id: 3,
    name: "Filters & Fittings",
    description: "Advanced filtration systems to protect your irrigation equipment",
    icon: Filter,
    placeholder: "[Image – Filters & fittings]",
  },
  {
    id: 4,
    name: "Drip Irrigation Kits",
    description: "Complete drip irrigation solutions for precise water delivery",
    icon: Sprout,
    placeholder: "[Image – Drip irrigation kit]",
  },
  {
    id: 5,
    name: "Sprinklers & Irristands",
    description: "Professional sprinkler systems and irristands for optimal coverage",
    icon: Waves,
    placeholder: "[Image – Sprinklers]",
  },
  {
    id: 6,
    name: "Centre Pivot & Travelling Booms",
    description: "Large-scale irrigation systems for extensive agricultural operations",
    icon: Wind,
    placeholder: "[Image – Centre pivot]",
  },
  {
    id: 7,
    name: "Valves & Controllers",
    description: "Smart control systems for automated irrigation management",
    icon: Droplet,
    placeholder: "[Image – Valves]",
  },
  {
    id: 8,
    name: "Fertilizer Injectors",
    description: "Precision equipment for fertigation and nutrient delivery",
    icon: Sprout,
    placeholder: "[Image – Fertilizer injector]",
  },
];

export default function ProductsGrid() {
  return (
    <section 
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-parchment relative"
      aria-labelledby="products-heading"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 id="products-heading" className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Irrigation Equipment
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Premium quality irrigation solutions designed for Zimbabwe's agricultural needs
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {irrigationProducts.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.id}
                className="ornate-card group cursor-pointer"
                variants={staggerItem}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-600 text-primary-dark">
                    {product.name}
                  </h3>
                  <p className="font-body text-sm text-primary/70 flex-grow">
                    {product.description}
                  </p>
                  <div className="w-full h-32 bg-parchment-dark rounded flex items-center justify-center text-xs text-primary/50 mb-4">
                    {product.placeholder}
                  </div>
                  <button 
                    className="btn-secondary w-full text-sm"
                    aria-label={`Enquire about ${product.name}`}
                  >
                    Enquire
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


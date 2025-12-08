"use client";

import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { 
  ClipboardCheck, 
  DraftingCompass, 
  Wrench, 
  Headphones, 
  Settings, 
  Drill, 
  Zap 
} from "lucide-react";

const services = [
  {
    id: 1,
    name: "Site Assessment & Technical Advice",
    description: "Comprehensive on-site evaluation and expert technical guidance for your irrigation needs",
    icon: ClipboardCheck,
  },
  {
    id: 2,
    name: "Design of Irrigation Systems",
    description: "Custom irrigation system designs tailored to your farm's specific requirements",
    icon: DraftingCompass,
  },
  {
    id: 3,
    name: "Installation of Irrigation Schemes",
    description: "Professional installation services ensuring optimal system performance",
    icon: Wrench,
  },
  {
    id: 4,
    name: "Technical Sales & Support",
    description: "Expert product recommendations and ongoing technical assistance",
    icon: Headphones,
  },
  {
    id: 5,
    name: "Repair & Maintenance of Irrigation Systems",
    description: "Reliable maintenance and repair services to keep your systems running smoothly",
    icon: Settings,
  },
  {
    id: 6,
    name: "Borehole Survey, Drilling & Installation",
    description: "Complete borehole services from survey to installation",
    icon: Drill,
  },
  {
    id: 7,
    name: "Design & Installation of Solar Systems",
    description: "Solar solutions for homes, farms, water pumping units, and commercial setups",
    icon: Zap,
  },
];

export default function Services() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-parchment relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Our Services
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            End-to-end solutions from initial assessment to ongoing support
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary opacity-30" />

          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={service.id}
                  className="relative flex items-center"
                  variants={staggerItem}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-0 w-16 justify-center z-10">
                    <div className="w-4 h-4 rounded-full bg-secondary border-4 border-parchment shadow-lg" />
                  </div>

                  <div className={`w-full md:ml-20 ${isEven ? "md:pr-8" : "md:pl-8"}`}>
                    <div className="ornate-card">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-grow">
                          <h3 className="font-display text-xl md:text-2xl font-600 text-primary-dark mb-2">
                            {service.name}
                          </h3>
                          <p className="font-body text-primary/70">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}



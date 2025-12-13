"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// Define animation variants locally to avoid conflicts
const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light opacity-90" />
        <div 
          className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"grain\" width=\"100\" height=\"100\" patternUnits=\"userSpaceOnUse\"%3E%3Ccircle cx=\"25\" cy=\"25\" r=\"1\" fill=\"%23ffffff\" opacity=\"0.05\"/%3E%3Ccircle cx=\"75\" cy=\"75\" r=\"1\" fill=\"%23ffffff\" opacity=\"0.05\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100\" height=\"100\" fill=\"url(%23grain)\"/%3E%3C/svg%3E')] opacity-30"
          style={{ backgroundSize: "200px 200px" }}
        />
        {/* Placeholder for hero image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white/20 text-6xl font-display">
            [Hero Image – Smart irrigation + solar]
          </div>
        </div>
      </div>

      {/* Ornate Border Frame */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="decorative-frame bg-white/10 backdrop-blur-sm"
          initial="initial"
          animate="animate"
          variants={fadeIn}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="text-center space-y-6"
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          >
            <motion.h1
              className="font-display text-5xl md:text-7xl lg:text-8xl font-900 text-white text-shadow-lg mb-4"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            >
              Manase Utilities
            </motion.h1>
            <motion.p
              className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            >
              Premium Irrigation & Solar Solutions for Zimbabwe
            </motion.p>
            <motion.p
              className="font-body text-lg md:text-xl text-white/80 max-w-2xl mx-auto"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
            >
              Expert farm-based advice, end-to-end service from pump to panel
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
            >
              <a href="#services" className="btn-primary text-white border-secondary hover:bg-secondary/20 flex items-center justify-center gap-2">
                Explore Our Services
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#contact" className="btn-secondary bg-secondary/20 text-white border-white/30 hover:bg-secondary/30">
                Contact Us
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
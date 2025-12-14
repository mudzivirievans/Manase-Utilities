"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light opacity-90" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="decorative-frame bg-white/10 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-900 text-white text-shadow-lg mb-4">
              Manase Utilities
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Premium Irrigation & Solar Solutions for Zimbabwe
            </p>
            <p className="font-body text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Expert farm-based advice, end-to-end service from pump to panel
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <a href="#services" className="btn-primary text-white border-secondary hover:bg-secondary/20 flex items-center justify-center gap-2">
                Explore Our Services
                <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#contact" className="btn-secondary bg-secondary/20 text-white border-white/30 hover:bg-secondary/30">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

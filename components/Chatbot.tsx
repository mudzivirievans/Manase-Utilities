"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary shadow-lg flex items-center justify-center text-secondary hover:bg-primary-light transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat"
      >
        <MessageCircle className="w-8 h-8" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-8rem)]"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="ornate-card h-full flex flex-col bg-parchment-light">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b-2 border-accent/30 mb-4">
                <h3 className="font-display text-xl font-600 text-primary-dark">
                  Manase Utilities Virtual Assistant
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded hover:bg-parchment-dark transition-colors"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5 text-primary" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-grow flex items-center justify-center p-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <MessageCircle className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="font-display text-lg font-600 text-primary-dark">
                    Coming Soon
                  </h4>
                  <p className="font-body text-sm text-primary/70">
                    Our virtual assistant is currently under development. In the meantime, please contact us directly via phone or email for immediate assistance.
                  </p>
                  <div className="pt-4 space-y-2 text-sm">
                    <p className="font-body text-primary-dark font-semibold">Contact Us:</p>
                    <p className="font-body text-primary/70">+263 771 035 308</p>
                    <p className="font-body text-primary/70">sales@manaseutilities.co.zw</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}



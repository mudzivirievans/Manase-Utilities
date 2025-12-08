"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "What types of irrigation systems do you design and install?",
    answer: "We design and install a wide range of irrigation systems including drip irrigation, sprinkler systems, centre pivot systems, travelling booms, and custom solutions tailored to your specific farm needs. Our team will assess your site and recommend the best system for your crops and terrain.",
  },
  {
    id: 2,
    question: "How do I know if I need a borehole for my farm?",
    answer: "If you don't have reliable access to municipal water or surface water sources, a borehole can provide a consistent water supply. We offer comprehensive borehole services including site surveys, drilling, and installation. Contact us for a free site assessment to determine if a borehole is right for your property.",
  },
  {
    id: 3,
    question: "Can solar power be used for irrigation systems?",
    answer: "Absolutely! Solar-powered irrigation systems are an excellent sustainable solution, especially in areas with limited grid access. We design and install complete solar water pumping units that can power your irrigation systems efficiently while reducing operational costs.",
  },
  {
    id: 4,
    question: "What maintenance do irrigation systems require?",
    answer: "Regular maintenance includes checking filters, inspecting pipes for leaks, cleaning sprinkler heads, and ensuring pumps are functioning properly. We offer comprehensive maintenance services and can create a maintenance schedule tailored to your system. Most systems benefit from quarterly inspections.",
  },
  {
    id: 5,
    question: "How long does installation typically take?",
    answer: "Installation time varies based on the complexity and size of the system. Simple drip irrigation systems may take 1-2 days, while larger centre pivot systems can take 1-2 weeks. We'll provide a detailed timeline during the quotation phase.",
  },
  {
    id: 6,
    question: "Do you provide training on how to operate the systems?",
    answer: "Yes! We provide comprehensive training as part of our installation service. This includes operating instructions, maintenance procedures, and troubleshooting tips. We also offer ongoing support and are always available to answer questions.",
  },
  {
    id: 7,
    question: "What areas in Zimbabwe do you serve?",
    answer: "We primarily serve the Banket area and surrounding regions, but we can provide services across Zimbabwe. Our team travels for site assessments and installations. Contact us to discuss your location and we'll determine the best approach for your project.",
  },
  {
    id: 8,
    question: "Do you offer financing or payment plans?",
    answer: "We understand that irrigation and solar systems are significant investments. While we primarily work with upfront payments, we're happy to discuss payment options and can work with you to find a solution that fits your budget. Please contact us to discuss your specific needs.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-parchment relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-lg text-primary/80">
            Everything you need to know about our services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              className="ornate-card cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => toggleFAQ(faq.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleFAQ(faq.id);
                }
              }}
              aria-expanded={openId === faq.id}
              aria-controls={`faq-answer-${faq.id}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-grow">
                  <h3 className="font-display text-lg font-600 text-primary-dark mb-2">
                    {faq.question}
                  </h3>
                  <AnimatePresence>
                    {openId === faq.id && (
                      <motion.p
                        id={`faq-answer-${faq.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="font-body text-primary/70 overflow-hidden"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <motion.div
                  animate={{ rotate: openId === faq.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-6 h-6 text-primary" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


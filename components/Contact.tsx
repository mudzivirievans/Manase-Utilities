"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We'll contact you soon.");
    setFormData({ name: "", phone: "", email: "", location: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-parchment-dark to-parchment relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-900 text-primary-dark mb-4">
            Contact & Location
          </h2>
          <p className="font-body text-lg text-primary/80 max-w-2xl mx-auto">
            Get in touch with our team for expert advice and service
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="ornate-card">
              <h3 className="font-display text-2xl font-600 text-primary-dark mb-6">
                Get In Touch
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm text-primary/70 mb-1">Phone</p>
                    <a href="tel:+263771035308" className="font-body text-primary-dark hover:text-primary">
                      +263 771 035 308
                    </a>
                    <br />
                    <a href="tel:+263771190117" className="font-body text-primary-dark hover:text-primary">
                      +263 771 190 117
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm text-primary/70 mb-1">Email</p>
                    <a href="mailto:sales@manaseutilities.co.zw" className="font-body text-primary-dark hover:text-primary block">
                      sales@manaseutilities.co.zw
                    </a>
                    <a href="mailto:manaseutilities@gmail.com" className="font-body text-primary-dark hover:text-primary block">
                      manaseutilities@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm text-primary/70 mb-1">Address</p>
                    <p className="font-body text-primary-dark">
                      215 Along Harare–Chirundu Highway,<br />
                      Banket Town, Banket
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm text-primary/70 mb-1">Operating Hours</p>
                    <p className="font-body text-primary-dark">
                      Mon–Fri: 8:00 – 17:00<br />
                      Sat: 8:00 – 15:00<br />
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="ornate-card">
              <div className="h-64 bg-parchment-dark rounded flex items-center justify-center text-primary/50">
                [Map – Manase Utilities location]
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="ornate-card">
              <h3 className="font-display text-2xl font-600 text-primary-dark mb-6">
                Send Us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block font-body text-sm font-medium text-primary-dark mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded bg-parchment-light focus:outline-none focus:border-primary font-body"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-body text-sm font-medium text-primary-dark mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded bg-parchment-light focus:outline-none focus:border-primary font-body"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-body text-sm font-medium text-primary-dark mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded bg-parchment-light focus:outline-none focus:border-primary font-body"
                  />
                </div>
                <div>
                  <label htmlFor="location" className="block font-body text-sm font-medium text-primary-dark mb-2">
                    Farm/Project Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded bg-parchment-light focus:outline-none focus:border-primary font-body"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-body text-sm font-medium text-primary-dark mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded bg-parchment-light focus:outline-none focus:border-primary font-body resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}



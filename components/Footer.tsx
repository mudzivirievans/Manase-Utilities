"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-display text-2xl font-900 mb-4 text-secondary">
              Manase Utilities
            </h3>
            <p className="font-body text-white/80 mb-4 max-w-md">
              Premium irrigation equipment and solar power solutions for Zimbabwe. Expert farm-based advice and end-to-end service from pump to panel.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+263 771 035 308 / +263 771 190 117</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>sales@manaseutilities.co.zw</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>215 Along Harare–Chirundu Highway, Banket Town, Banket</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-600 mb-4 text-secondary">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#home" className="font-body text-white/80 hover:text-secondary transition-colors">
                Home
              </Link>
              <Link href="#products" className="font-body text-white/80 hover:text-secondary transition-colors">
                Products
              </Link>
              <Link href="#services" className="font-body text-white/80 hover:text-secondary transition-colors">
                Services
              </Link>
              <Link href="#projects" className="font-body text-white/80 hover:text-secondary transition-colors">
                Projects
              </Link>
              <Link href="#contact" className="font-body text-white/80 hover:text-secondary transition-colors">
                Contact
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-display text-lg font-600 mb-4 text-secondary">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary hover:text-primary-dark transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary hover:text-primary-dark transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary hover:text-primary-dark transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-secondary hover:text-primary-dark transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="font-body text-white/60 text-sm">
            © {new Date().getFullYear()} Manase Utilities. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}



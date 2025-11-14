"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="col-span-1 md:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold text-white">Vyom<span className="gradient-text">Garud</span></span>
            </div>
            <p className="text-charcoal-400 mb-6 max-w-md">
              Leading the future of autonomous UAV systems with military-grade precision, 
              reliability, and innovation for defense and critical infrastructure operations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-charcoal-900 border border-charcoal-800 flex items-center justify-center hover:border-primary transition-all hover:scale-110">
                <Twitter className="w-5 h-5 text-charcoal-400 hover:text-primary transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-charcoal-900 border border-charcoal-800 flex items-center justify-center hover:border-primary transition-all hover:scale-110">
                <Linkedin className="w-5 h-5 text-charcoal-400 hover:text-primary transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-charcoal-900 border border-charcoal-800 flex items-center justify-center hover:border-primary transition-all hover:scale-110">
                <Github className="w-5 h-5 text-charcoal-400 hover:text-primary transition-colors" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#capabilities" className="text-charcoal-400 hover:text-primary transition-colors">Capabilities</a></li>
              <li><a href="#about" className="text-charcoal-400 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-charcoal-400 hover:text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="text-charcoal-400 hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-charcoal-400 hover:text-primary transition-colors">Partners</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-charcoal-400 text-sm">defense@vyomgarud.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-charcoal-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-charcoal-400 text-sm">Bangalore, India</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-charcoal-800 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-charcoal-500 text-sm mb-4 md:mb-0">
            © 2025 VyomGarud. All rights reserved. | Defense Technology Certified
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-charcoal-500 hover:text-primary text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-charcoal-500 hover:text-primary text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-charcoal-500 hover:text-primary text-sm transition-colors">Compliance</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

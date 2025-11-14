"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Award } from 'lucide-react';

const highlights = [
  {
    icon: CheckCircle,
    title: "Mission Proven Reliability",
    description: "Over 10,000 successful mission hours in diverse operational theaters with 99.9% system availability."
  },
  {
    icon: Clock,
    title: "Rapid Deployment Capability",
    description: "Systems designed for quick deployment and operational readiness within 30 minutes of arrival."
  },
  {
    icon: Award,
    title: "Industry Leading Innovation",
    description: "Multiple patents in autonomous navigation, AI-driven threat detection, and stealth technology."
  }
];

export default function Highlights() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Why Choose <span className="gradient-text">VyomGarud</span>
          </h2>
          <p className="text-xl text-charcoal-300 max-w-4xl mx-auto leading-relaxed">
            Unmatched performance, proven reliability, and cutting-edge technology 
            that sets the standard for autonomous UAV systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative bg-charcoal-900/50 rounded-2xl p-8 border border-charcoal-700 h-full card-hover">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <highlight.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  {highlight.title}
                </h3>
                <p className="text-charcoal-400 leading-relaxed">
                  {highlight.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 px-8 py-6 rounded-2xl bg-charcoal-900/30 border border-charcoal-700">
            <div className="text-left">
              <div className="text-3xl font-bold gradient-text mb-1">15+</div>
              <div className="text-sm text-charcoal-400">Countries Deployed</div>
            </div>
            <div className="w-px h-12 bg-charcoal-700" />
            <div className="text-left">
              <div className="text-3xl font-bold gradient-text mb-1">50+</div>
              <div className="text-sm text-charcoal-400">Strategic Partners</div>
            </div>
            <div className="w-px h-12 bg-charcoal-700" />
            <div className="text-left">
              <div className="text-3xl font-bold gradient-text mb-1">$2M+</div>
              <div className="text-sm text-charcoal-400">R&D Investment</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

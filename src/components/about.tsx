"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Globe } from 'lucide-react';

export default function About() {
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
            <span className="gradient-text">Mission</span> Critical Excellence
          </h2>
          <p className="text-xl text-charcoal-300 max-w-4xl mx-auto leading-relaxed">
            VyomGarud pioneers the next generation of autonomous UAV systems, 
            delivering unmatched precision, reliability, and tactical superiority 
            for defense and critical infrastructure operations worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center p-8 rounded-2xl bg-charcoal-900/50 border border-charcoal-700 card-hover"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Target className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Precision Engineering</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Cutting-edge aerospace engineering meets military-grade durability 
              in every system we design and deploy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center p-8 rounded-2xl bg-charcoal-900/50 border border-charcoal-700 card-hover"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Compass className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Advanced Autonomy</h3>
            <p className="text-charcoal-400 leading-relaxed">
              AI-powered navigation and decision-making systems that operate 
              flawlessly in the most challenging environments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center p-8 rounded-2xl bg-charcoal-900/50 border border-charcoal-700 card-hover"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <Globe className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">Global Operations</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Trusted by defense forces and critical infrastructure providers 
              across multiple continents.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

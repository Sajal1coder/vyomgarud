"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Camera, Navigation, Shield, Battery, Wifi } from 'lucide-react';

const capabilities = [
  {
    icon: Cpu,
    title: "AI-Powered Systems",
    description: "Advanced machine learning algorithms for real-time threat detection and autonomous decision making in complex operational environments.",
    features: ["Neural Networks", "Computer Vision", "Predictive Analytics"]
  },
  {
    icon: Camera,
    title: "Surveillance & Reconnaissance",
    description: "High-resolution imaging and sensor suites providing unparalleled situational awareness and intelligence gathering capabilities.",
    features: ["4K Video", "Thermal Imaging", "Multi-spectral Analysis"]
  },
  {
    icon: Navigation,
    title: "Precision Navigation",
    description: "Redundant GPS-denied navigation systems ensuring mission completion even in electronic warfare environments.",
    features: ["Inertial Navigation", "Terrain Mapping", "Anti-jamming"]
  },
  {
    icon: Shield,
    title: "Defense & Security",
    description: "Integrated countermeasure systems and hardened airframes designed for maximum survivability in hostile conditions.",
    features: ["Stealth Technology", "Electronic Countermeasures", "Armor Plating"]
  }
];

export default function Capabilities() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">Capabilities</span> & Products
          </h2>
          <p className="text-xl text-charcoal-300 max-w-4xl mx-auto leading-relaxed">
            Comprehensive UAV solutions engineered for mission-critical operations 
            across defense, security, and infrastructure sectors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-charcoal-800/50 rounded-2xl p-8 border border-charcoal-700 hover:border-primary/50 card-hover"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <capability.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                    {capability.title}
                  </h3>
                  <p className="text-charcoal-400 mb-6 leading-relaxed">
                    {capability.description}
                  </p>
                  <div className="space-y-2">
                    {capability.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-charcoal-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          <div className="bg-charcoal-800/30 rounded-xl p-6 border border-charcoal-700 text-center">
            <Battery className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">48hr+</div>
            <div className="text-sm text-charcoal-400">Endurance</div>
          </div>
          <div className="bg-charcoal-800/30 rounded-xl p-6 border border-charcoal-700 text-center">
            <Wifi className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">100km</div>
            <div className="text-sm text-charcoal-400">Range</div>
          </div>
          <div className="bg-charcoal-800/30 rounded-xl p-6 border border-charcoal-700 text-center">
            <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">MIL-STD</div>
            <div className="text-sm text-charcoal-400">Certified</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

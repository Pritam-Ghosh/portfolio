"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section className="py-24 relative bg-card-bg/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Education <span className="text-gradient">Background</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-8 rounded-3xl"
          >
            <GraduationCap className="text-primary mb-4 w-10 h-10" />
            <h3 className="text-2xl font-bold text-white mb-2">B.Tech in Computer Science & Engineering</h3>
            <p className="text-gray-400 font-medium mb-1">Techno International Newtown, Kolkata</p>
            <p className="text-primary text-sm font-semibold mb-4">2020 - 2023</p>
            <div className="inline-block px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/20 font-bold">
              CGPA: 8.52
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass p-8 rounded-3xl"
          >
            <GraduationCap className="text-secondary mb-4 w-10 h-10" />
            <h3 className="text-2xl font-bold text-white mb-2">Diploma in Computer Science & Technology</h3>
            <p className="text-gray-400 font-medium mb-1">Elite Polytechnic Institute, Kolkata</p>
            <p className="text-secondary text-sm font-semibold mb-4">2017 - 2020</p>
            <div className="inline-block px-4 py-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20 font-bold">
              CGPA: 6.9
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

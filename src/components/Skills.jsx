"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Programming Languages", items: ["JavaScript"] },
  { category: "UI & Frameworks", items: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "React js", "Next js", "React Native", "Redux Toolkit"] },
  { category: "Mobile Development", items: ["React Native CLI", "Expo"] },
  { category: "Databases", items: ["MySQL"] },
  { category: "Version Control & Tools", items: ["npm", "yarn", "Git", "GitHub"] },
  { category: "Operating Systems", items: ["Windows", "MacOS", "Linux (Ubuntu)"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-secondary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A comprehensive list of the tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-bold text-white mb-6 pl-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3 pl-4">
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-300 hover:text-white transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

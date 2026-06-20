"use client";

import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Windows 11 Clone",
    subtitle: "Desktop Environment Simulation",
    description: "A comprehensive Windows 11 desktop environment simulation featuring an interactive lock screen, start menu, navigation panel, automated grading, and a real-time weather widget.",
    image: "https://images.unsplash.com/photo-1618424181497-157f25b6ce50?q=80&w=1000&auto=format&fit=crop",
    tech: ["HTML5", "CSS3", "JavaScript", "DOM APIs", "Weather API"],
    features: [
      "Authentic Windows Lock Screen & login transition",
      "Interactive Start Menu & responsive taskbar",
      "Dynamic weather widget with real-time API integrations",
      "Automated grading and agent-based validation systems"
    ],
    github: "https://github.com/pritam7599/win11-clone",
    live: "https://win11-clone-pritam.netlify.app",
    video: "https://youtube.com"
  },
  {
    title: "WhatsApp Clone",
    subtitle: "Real-Time Messaging Application",
    description: "A complete real-time messaging application supporting instant message delivery, media sharing, user online/offline presence tracking, and secure authentication.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    tech: ["React.js", "Tailwind CSS", "Firebase Auth", "Firestore", "Cloud Storage"],
    features: [
      "Google authentication integration",
      "Real-time instant messaging with database listeners",
      "Active presence tracking (online/offline statuses)",
      "Media attachments, user profiles, and search filters"
    ],
    github: "https://github.com/pritam7599/WhatsApp-clone",
    live: "https://whatsapp-clone-pritam.web.app",
    video: "https://youtube.com"
  },
  {
    title: "Design Studio",
    subtitle: "Design.com Clone",
    description: "A web-based graphic design editor inspired by Design.com, supporting drag-and-drop elements, interactive canvas editing, and background customization.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    tech: ["Next.js", "React.js", "JavaScript", "HTML5 Canvas", "Fabric.js", "CSS3"],
    features: [
      "Drag-and-drop canvas editor for images, text, and design elements",
      "Real-time editing: resize, rotate, move, and layer/depth management",
      "Dynamic text customization tools & custom background properties",
      "Image upload, design asset integration, and high-quality design export"
    ],
    github: "https://github.com/Pritam-Ghosh/design.com--clone",
    live: "https://designcom-clone-alpha.vercel.app/",
    video: null
  },
  {
    title: "LensLoop",
    subtitle: "Social Media & Photo Mobile App",
    description: "A responsive image-management mobile application with offline-first synchronization, temporary 24-hour media stories, and direct camera/video capturing capabilities.",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1000&auto=format&fit=crop",
    tech: ["React Native", "React Native CLI", "JavaScript", "AsyncStorage"],
    features: [
      "Responsive image grids and sliders for photo previewing",
      "AutoSync feature for local storage data backup",
      "24-hour social stories format for temporary updates",
      "Integrated native camera module for capturing photos and video"
    ],
    github: "https://github.com/pritam7599/LensLoop",
    live: null,
    video: null
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-card-bg/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            Some of my recent work that showcases my technical skills and design approach.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="text-xs font-semibold text-primary bg-background/80 backdrop-blur px-2.5 py-1 rounded-md border border-primary/20">
                    {project.subtitle}
                  </span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-6 flex-1">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Key Features</h4>
                  <ul className="text-xs text-gray-400 space-y-1 list-disc pl-4">
                    {project.features.map((feat, i) => (
                      <li key={i}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-[10px] font-medium text-secondary bg-secondary/10 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-wrap items-center gap-4 border-t border-card-border pt-4 mt-auto">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
                    >
                      <FaGithub size={14} /> Code
                    </a>
                  )}
                  {project.live && (
                    <a 
                      href={project.live} 
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {project.video && (
                    <a 
                      href={project.video} 
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors"
                    >
                      <Play size={12} className="fill-current" /> Demo Video
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Devant IT Solutions Pvt. Ltd.",
    location: "Kolkata, India",
    date: "May 2026 - Present",
    skills: ["React.js", "Next.js", "JavaScript", "REST APIs", "Tailwind CSS", "Redux Toolkit"],
    description: [
      "Engineering responsive, optimized web applications using React.js and Next.js, ensuring maximum client satisfaction.",
      "Developing and maintaining modular UI components and core business features to enhance platform scalability.",
      "Integrating backend APIs and optimizing application state management for seamless user interactions.",
      "Collaborating with cross-functional teams in an agile environment to design, debug, and ship production-ready features."
    ],
  },
  {
    role: "Frontend Developer",
    company: "Ascinate Technology",
    location: "Kolkata, India",
    date: "May 2025 - April 2026",
    skills: ["React.js", "Next.js", "React Native", "Git", "GitHub", "Performance Optimization"],
    description: [
      "Developed responsive web applications using React.js and Next.js, ensuring optimized performance and cross-device compatibility.",
      "Built reusable UI components including modals, dashboards, navigation panels, and dynamic layouts.",
      "Worked on mobile app development using React Native, designing responsive UI screens and improving mobile usability.",
      "Collaborated with backend developers and designers to deliver scalable frontend solutions.",
      "Optimized frontend performance by refactoring components and improving rendering efficiency.",
      "Maintained version control using Git and GitHub following best coding practices."
    ],
  },
  {
    role: "HTML Developer Intern",
    company: "TrymbLink",
    location: "Remote",
    date: "August 2024 - February 2025",
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Layouts"],
    description: [
      "Built and maintained responsive web pages using HTML5, CSS3, JavaScript, and Bootstrap.",
      "Collaborated with developers and designers to implement modern UI components and responsive layouts.",
      "Improved website responsiveness and cross-browser compatibility across desktop and mobile devices.",
      "Participated in debugging, UI enhancements, and frontend optimization tasks during development cycles."
    ],
  },
  {
    role: "Web Developer Intern",
    company: "Raise Digital",
    location: "Remote",
    date: "March 2022 - July 2022",
    skills: ["HTML5", "CSS3", "JavaScript", "Material UI", "REST APIs"],
    description: [
      "UI Design: HTML5, CSS, JavaScript, Material UI.",
      "Developed dynamic platform to elevate online sales.",
      "Collaborated with a team to provide API functionalities."
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            My career journey and the companies I&apos;ve had the pleasure to work with.
          </p>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-card-border before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 bg-background text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 transform -translate-x-1/2">
                <Briefcase size={18} />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] ml-14 md:ml-0 glass p-6 rounded-2xl hover:border-primary/50 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">
                    {exp.date}
                  </span>
                </div>
                <div className="text-gray-300 font-medium mb-4 flex items-center gap-2">
                  <span>{exp.company}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-500" />
                  <span className="text-gray-400 text-sm">{exp.location}</span>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-gray-400 text-sm md:text-base mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="pl-2">{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="text-xs font-medium text-secondary bg-secondary/10 px-2.5 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Mail, Phone, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-24 pb-8 border-t border-card-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-32 bg-primary/20 blur-[100px] -z-10" />
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold mb-4 text-white">Let&apos;s build something <span className="text-gradient">amazing</span> together.</h2>
            <p className="text-gray-400 max-w-md mx-auto md:mx-0">
              I am currently available for new opportunities. Whether you have a project to discuss or just want to say hi, my inbox is open.
            </p>
          </div>
          <div className="flex gap-4">
            <a href="mailto:pritam7599@gmail.com" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:border-primary transition-all hover:scale-110">
              <Mail size={20} />
            </a>
            <a href="https://github.com/pritam7599" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:border-primary transition-all hover:scale-110">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/pritam7599" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:border-primary transition-all hover:scale-110">
              <FaLinkedin size={20} />
            </a>
            <a href="tel:+919163629383" className="w-12 h-12 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white hover:border-primary transition-all hover:scale-110">
              <Phone size={20} />
            </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-card-border text-gray-500 text-sm gap-4">
          <p>© {new Date().getFullYear()} Pritam Ghosh. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js & Tailwind CSS <Heart size={14} className="text-primary" />
          </p>
        </div>
      </div>
    </footer>
  );
}

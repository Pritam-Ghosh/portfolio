import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/30 selection:text-white">
      <Navbar />
      <div className="flex-1 w-full">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Education />
      </div>
      <Footer />
    </main>
  );
}

"use client";

import dynamic from "next/dynamic";
import Navbar from "./Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

const DataViz = dynamic(() => import("./sections/DataViz"), { ssr: false });
const Projects = dynamic(() => import("./sections/Projects"), { ssr: false });

export default function Portfolio() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <DataViz />
      <Skills />
      <Projects />
      <Contact />
      
      <footer className="py-12 border-t border-primary/5 text-center">
        <p className="text-sm text-foreground/40 font-medium">
          &copy; {new Date().getFullYear()} Bhavay Goyal. Built with Next.js & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}

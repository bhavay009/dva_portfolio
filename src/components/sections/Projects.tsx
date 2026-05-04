"use client";

import { useState } from "react";
import Section from "../Section";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "NYC Real Estate Analysis",
    category: "Data Analytics",
    image: "/projects/nyc-real-estate.png",
    description: "Conducted exploratory data analysis on NYC property sales to identify pricing trends and market volatility across different boroughs.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    keyResult: "Identified a 12% seasonality trend in residential property pricing.",
    github: "https://github.com",
    demo: "#",
  },
  {
    id: 2,
    title: "Google Play Store Insights",
    category: "Data Analytics",
    image: "/projects/google-play.png",
    description: "Analyzed app store metadata to find correlations between app ratings, size, and category performance.",
    tech: ["Python", "Tableau", "SQL"],
    keyResult: "Discovered 85% of high-rated apps share specific metadata patterns.",
    github: "https://github.com",
    demo: "#",
  },
  {
    id: 3,
    title: "Full-Stack SaaS Dashboard",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    description: "Built a production-ready dashboard for tracking environmental sustainability metrics using modern web technologies.",
    tech: ["Next.js", "React", "MongoDB", "Node.js"],
    keyResult: "Implemented real-time data sync with less than 50ms latency.",
    github: "https://github.com",
    demo: "#",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Data Analytics", "Web Development"];

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <Section id="projects" className="border-t border-foreground/5 bg-foreground/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Selected Projects</h2>
            <p className="text-lg text-foreground/50 max-w-xl font-medium">
              A collection of work spanning data science and full-stack development, focusing on solving real-world problems.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-foreground/5 p-1 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-background text-foreground shadow-sm"
                    : "hover:bg-foreground/5 text-foreground/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group flex flex-col h-full bg-background border border-foreground/5 rounded-2xl overflow-hidden hover:border-primary/20 transition-all"
              >
                <div className="relative h-64 w-full overflow-hidden bg-foreground/5">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                <div className="p-8 flex flex-col flex-grow space-y-6">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <p className="text-sm text-foreground/50 leading-relaxed font-medium">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-md bg-foreground/5 text-[11px] font-bold text-foreground/60">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-foreground/5 mt-auto">
                    <div className="flex items-start space-x-2 text-sm mb-6">
                      <span className="font-bold text-primary italic">Result:</span>
                      <span className="text-foreground/70 font-medium">{project.keyResult}</span>
                    </div>

                    <div className="flex items-center space-x-4">
                      <a 
                        href={project.github} 
                        className="flex items-center space-x-2 text-sm font-bold hover:text-primary transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repo</span>
                      </a>
                      <a 
                        href={project.demo} 
                        className="flex items-center space-x-2 text-sm font-bold hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Project Details</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

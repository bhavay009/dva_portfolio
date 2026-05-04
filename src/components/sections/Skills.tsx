"use client";

import Section from "../Section";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: ["Python", "SQL", "JavaScript", "TypeScript", "Java", "C++"],
  },
  {
    category: "Data Science & ML",
    items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-Learn", "TensorFlow"],
  },
  {
    category: "Development",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS", "Redux"],
  },
  {
    category: "Visualization & BI",
    items: ["Tableau", "Power BI", "Plotly", "Excel", "Chart.js", "D3.js"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis", "Firebase"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "VS Code", "Postman", "Figma", "Jupyter"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" className="border-t border-foreground/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center md:text-left">Technical Skills</h2>
          <p className="text-lg text-foreground/50 max-w-2xl font-medium text-center md:text-left">
            A comprehensive overview of the technologies and tools I've mastered through projects and academic research.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-12">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary/80 border-l-2 border-primary pl-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-foreground/5 text-sm font-medium border border-foreground/5 hover:border-primary/20 hover:bg-primary/5 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

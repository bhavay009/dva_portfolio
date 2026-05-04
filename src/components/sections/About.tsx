"use client";

import Section from "../Section";
import { Database, Code2, LineChart, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Section id="about" className="border-t border-foreground/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Professional Profile</h2>
              <p className="text-lg text-foreground/60 leading-relaxed font-medium">
                I am a final-year student specializing in AI & Machine Learning, with a professional focus on bridging the gap between data engineering and user-facing applications.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Briefcase, text: "Specialized in Data Analytics & Visualization" },
                { icon: GraduationCap, text: "AI & ML Student at Rishihood University" },
                { icon: MapPin, text: "Based in Sonipat, India (Open to Remote)" },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-4 text-foreground/70">
                  <div className="p-2 rounded-lg bg-foreground/5">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Data Analytics",
                icon: LineChart,
                desc: "Experienced in exploratory data analysis (EDA), statistical modeling, and data storytelling for decision-making.",
              },
              {
                title: "Full Stack Development",
                icon: Code2,
                desc: "Proficient in building scalable web applications using React, Next.js, and Node.js with a focus on performance.",
              },
              {
                title: "Machine Learning",
                icon: Database,
                desc: "Implementing ML models using Scikit-Learn and TensorFlow to solve predictive and classification problems.",
              },
              {
                title: "Tooling & DevOps",
                icon: Briefcase,
                desc: "Familiar with version control, CI/CD pipelines, and cloud deployment to ensure production-ready products.",
              },
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-2xl border border-foreground/5 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all">
                <div className="p-3 rounded-xl w-fit mb-6 bg-primary/10 text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-foreground/50 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

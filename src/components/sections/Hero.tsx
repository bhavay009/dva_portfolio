"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 px-4">
      <div className="max-w-4xl w-full space-y-10 text-center md:text-left md:flex md:items-center md:justify-between md:text-left gap-12">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 text-primary font-semibold tracking-tight text-sm"
          >
            <span>Based in India</span>
            <span className="w-1 h-1 rounded-full bg-primary/30" />
            <span>Open to Work</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-foreground"
            >
              Bhavay Goyal<br />
              <span className="text-foreground/50 text-4xl md:text-6xl">Data Analyst & Full Stack Developer</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-foreground/60 max-w-2xl leading-relaxed"
            >
              I build data-driven products that translate complex information into actionable insights. Specializing in AI/ML research and modern web architecture.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4"
          >
            <Link
              href="#projects"
              className="px-8 py-4 rounded-xl bg-foreground text-background font-semibold hover:bg-foreground/90 transition-all flex items-center space-x-2"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/resume.pdf"
              className="px-8 py-4 rounded-xl border border-foreground/10 hover:bg-foreground/5 font-semibold transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:block w-72 h-72 relative"
        >
          <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl" />
          <div className="relative z-10 w-full h-full glass-card rounded-3xl flex items-center justify-center border-foreground/5">
            <div className="grid grid-cols-2 gap-4 p-8">
              {[
                { label: "Projects", val: "15+" },
                { label: "Data Tools", val: "10+" },
                { label: "Languages", val: "5+" },
                { label: "Experience", val: "2y" },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-2xl font-bold">{stat.val}</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest opacity-40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

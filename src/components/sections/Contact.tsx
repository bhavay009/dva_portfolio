"use client";

import Section from "../Section";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";

export default function Contact() {
  return (
    <Section id="contact" className="border-t border-foreground/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Get in Touch</h2>
              <p className="text-lg text-foreground/50 max-w-xl font-medium">
                I'm currently looking for new opportunities in Data Analytics and Full Stack roles. If you have a project in mind or just want to say hi, feel free to reach out.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Mail, label: "Email", value: "bhavay.goyal@university.edu", href: "mailto:bhavay.goyal@university.edu" },
                { icon: Linkedin, label: "LinkedIn", value: "bhavay-goyal", href: "https://linkedin.com" },
                { icon: Github, label: "GitHub", value: "bhavayg", href: "https://github.com" },
              ].map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="flex flex-col space-y-1 p-6 rounded-xl border border-foreground/5 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-all"
                >
                  <link.icon className="w-5 h-5 text-primary mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">{link.label}</span>
                  <span className="font-bold text-sm truncate">{link.value}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-10 rounded-2xl bg-foreground/[0.02] border border-foreground/5">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-40">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-40">Message</label>
                <textarea 
                  rows={4}
                  placeholder="How can I help you?"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none font-medium resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-xl bg-foreground text-background font-bold hover:bg-foreground/90 transition-all flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}

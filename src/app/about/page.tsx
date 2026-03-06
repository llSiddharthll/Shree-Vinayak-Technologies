"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Hexagon,
  Network,
  Eye,
  Target,
  Map,
  Users,
  Award,
  Linkedin,
  Mail,
} from "lucide-react";

const TEAM = [
  {
    name: "Sanad Tiwari",
    role: "Chief Executive Officer",
    bio: "Visionary leader with 15+ years in enterprise IT strategy. Spearheaded digital transformation for 50+ government agencies across India.",
    initials: "ST",
  },
  {
    name: "Siddharth Tiwari",
    role: "Lead Developer",
    bio: "Full-stack architect specializing in React, Next.js, and cloud-native applications. Built scalable platforms handling millions of transactions daily.",
    initials: "ST",
  },
  {
    name: "Priya Sharma",
    role: "Head of Cybersecurity",
    bio: "CISSP-certified security expert with deep expertise in zero-trust architecture, SOC operations, and government compliance frameworks.",
    initials: "PS",
  },
  {
    name: "Amit Verma",
    role: "Cloud Architect",
    bio: "AWS & Azure certified architect with expertise in multi-cloud orchestration, IaC automation, and high-availability infrastructure designs.",
    initials: "AV",
  },
  {
    name: "Neha Gupta",
    role: "Project Manager",
    bio: "PMP-certified project lead managing cross-functional teams across 30+ simultaneous government and enterprise deployments.",
    initials: "NG",
  },
  {
    name: "Rahul Joshi",
    role: "Data Engineer",
    bio: "Expert in building petabyte-scale ETL pipelines, real-time analytics platforms, and AI/ML integration layers for public sector data.",
    initials: "RJ",
  },
];

export default function AboutPage() {
  const STAGGER = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const FADE_UP = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, bounce: 0.3 },
    },
  };

  return (
    <div className="relative z-10">
      {/* Header */}
      <section className="pt-32 pb-20 border-b border-white/10 relative overflow-hidden bg-black/40">
        <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#FF6B00]/10 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="section-badge mb-6 inline-flex"
          >
            <Hexagon size={16} /> Organizational Identity
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight"
          >
            Engineering the{" "}
            <span className="gradient-text">Digital Backbone</span> of the
            Nation.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 leading-relaxed"
          >
            Shree Vinayak Technologies was founded on a singular principle:
            bridging the severe technological divide between rigid governmental
            procedures and agile private-sector innovation.
          </motion.p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={STAGGER}
              className="glass-card p-12 relative overflow-hidden group hover:border-[#FF6B00]/20 transition-all"
            >
              <div className="absolute top-0 right-0 p-8 text-[#FF6B00]/10 group-hover:text-[#FF6B00]/20 transition-colors">
                <Target size={120} />
              </div>
              <motion.div
                variants={FADE_UP}
                className="w-14 h-14 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/30 flex items-center justify-center mb-8"
              >
                <Target size={28} className="text-[#FF9933]" />
              </motion.div>
              <motion.h3 variants={FADE_UP} className="text-3xl font-bold mb-4">
                Our Mission
              </motion.h3>
              <motion.p
                variants={FADE_UP}
                className="text-zinc-400 text-lg leading-relaxed relative z-10"
              >
                To architect, deploy, and maintain hyper-secure technology
                ecosystems that enable governments to serve citizens flawlessly
                and allow enterprises to scale exponentially without friction.
              </motion.p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={STAGGER}
              className="glass-card p-12 relative overflow-hidden group hover:border-[#FF6B00]/20 transition-all"
            >
              <div className="absolute top-0 right-0 p-8 text-[#FF9933]/10 group-hover:text-[#FF9933]/20 transition-colors">
                <Eye size={120} />
              </div>
              <motion.div
                variants={FADE_UP}
                className="w-14 h-14 rounded-xl bg-[#FF9933]/10 border border-[#FF9933]/30 flex items-center justify-center mb-8"
              >
                <Eye size={28} className="text-[#FF9933]" />
              </motion.div>
              <motion.h3 variants={FADE_UP} className="text-3xl font-bold mb-4">
                Our Vision
              </motion.h3>
              <motion.p
                variants={FADE_UP}
                className="text-zinc-400 text-lg leading-relaxed relative z-10"
              >
                To be the preeminent strategic technology partner globally
                recognized for eliminating digital latency across the largest,
                most complex institutional frameworks worldwide.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-b from-[#07070b] via-[#0d0d12] to-[#07070b] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-badge mb-6 inline-flex">
              <Users size={14} /> Our Team
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              The People Behind{" "}
              <span className="gradient-text">The Vision</span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              A powerhouse team of certified architects, security specialists,
              and engineers driving India&apos;s digital transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 group hover:border-[#FF6B00]/20 transition-all relative overflow-hidden"
              >
                {/* Decorative glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FF6B00]/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start gap-5 mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FF9933] flex items-center justify-center text-white font-bold text-xl shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                    {member.initials}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">
                      {member.name}
                    </h4>
                    <p className="text-[#FF9933] text-sm font-semibold">
                      {member.role}
                    </p>
                  </div>
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-6 relative z-10">
                  {member.bio}
                </p>

                <div className="flex gap-2 relative z-10">
                  <a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-[#FF9933] hover:border-[#FF6B00]/30 transition-all"
                  >
                    <Linkedin size={14} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-[#FF9933] hover:border-[#FF6B00]/30 transition-all"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Timeline / Data */}
      <section className="py-24 bg-[#050508] border-y border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 text-white">
              Milestones of Excellence
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#FF6B00] to-[#FF9933] mx-auto rounded-full"></div>
          </motion.div>

          <div className="space-y-12 border-l-2 border-[#FF6B00]/20 pl-8 ml-4 relative">
            <div className="absolute w-4 h-4 bg-[#FF6B00] rounded-full left-[-9px] top-2 shadow-[0_0_15px_#FF6B00]"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-2xl font-bold text-white mb-2">
                2018 — Genesis
              </h4>
              <p className="text-zinc-400">
                Founded by veteran network architects identifying critical
                vulnerabilities in legacy state systems.
              </p>
            </motion.div>

            <div className="absolute w-4 h-4 bg-[#FF6B00] rounded-full left-[-9px] top-[140px] shadow-[0_0_15px_#FF6B00]"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="pt-8"
            >
              <h4 className="text-2xl font-bold text-white mb-2">
                2021 — Federal Expansion
              </h4>
              <p className="text-zinc-400">
                Awarded primary infrastructure contracts automating vast
                departmental datasets to the cloud synchronously.
              </p>
            </motion.div>

            <div className="absolute w-4 h-4 bg-[#FF6B00] rounded-full left-[-9px] top-[280px] shadow-[0_0_15px_#FF6B00]"></div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="pt-8"
            >
              <h4 className="text-2xl font-bold text-white mb-2">
                2024 — Enterprise Dominance
              </h4>
              <p className="text-zinc-400">
                Launch of proprietary multi-tenant zero-trust networks scaled
                broadly into tier-1 commercial banking and logistics orgs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

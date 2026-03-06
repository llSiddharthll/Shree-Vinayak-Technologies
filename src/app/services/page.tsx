"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Network,
  ShieldCheck,
  DatabaseZap,
  ChevronRight,
  Server,
  Cloud,
  LockKeyhole,
  Binary,
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const FADE_IN_UP = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const services = [
    {
      id: "gov-sec",
      icon: <Building2 size={40} />,
      title: "Government Infrastructure Services",
      desc: "Architecting heavily compliant, redundant infrastructures expressly built for the scale of civilian and defense agencies. We streamline complex bureaucratic technology environments into hyper-efficient modernized pipelines.",
      features: [
        "FISMA & FedRAMP Compliance",
        "Legacy System Replacements",
        "Inter-agency Zero Trust Networks",
        "Disaster Recovery Outfitting",
      ],
      color: "from-[#10b981] to-[#047857]",
      bgGlow: "bg-[#10b981]",
    },
    {
      id: "ent-arch",
      icon: <Network size={40} />,
      title: "Enterprise Architecture & Scale",
      desc: "For global private enterprises requiring low-latency operations across scattered geographic zones. Deploying containerized microservices and automated network topologies.",
      features: [
        "Kubernetes & Docker Scaling",
        "Hybrid Cloud Migration Strategies",
        "High-Frequency Transaction Networks",
        "B2B API Gateways",
      ],
      color: "from-[#3b82f6] to-[#1d4ed8]",
      bgGlow: "bg-[#3b82f6]",
    },
    {
      id: "cyber-ops",
      icon: <LockKeyhole size={40} />,
      title: "Advanced Cyber Defense",
      desc: "A military-grade approach to securing endpoints, edge nodes, and central data repositories. We architect systems where breaches are mathematically impossible under standard attack vectors.",
      features: [
        "AI-Driven Threat Hunting",
        "Automated SOAR Implementations",
        "Ransomware Air-gap Strategies",
        "CISO Virtual Advisory",
      ],
      color: "from-[#f43f5e] to-[#be123c]",
      bgGlow: "bg-[#f43f5e]",
    },
    {
      id: "data-ai",
      icon: <DatabaseZap size={40} />,
      title: "Data Engineering & AI/ML",
      desc: "Translating extreme volumes of unstructured institutional data into predictive forecasting models using state-of-the-art machine learning integration layers.",
      features: [
        "Petabyte Scale Data Warehousing",
        "Real-time ETL Pipelines",
        "Predictive Citizen Service Models",
        "LLM Fine-Tuning on Gov Data",
      ],
      color: "from-[#a855f7] to-[#7e22ce]",
      bgGlow: "bg-green-500",
    },
  ];

  return (
    <div className="relative z-10 w-full overflow-hidden">
      {/* Header */}
      <section className="pt-32 pb-20 border-b border-white/5 relative bg-[#07070b]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00d2ff]/5 blur-[150px] rounded-full"></div>

        <div className="container mx-auto px-6 text-center max-w-4xl pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#00d2ff]/20 bg-[#00d2ff]/10 text-[#00d2ff] font-semibold text-sm mb-6 uppercase tracking-widest shadow-[0_0_20px_rgba(0,210,255,0.15)]"
          >
            <Server size={16} /> Technical Competencies
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight"
          >
            Comprehensive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500">
              Service Matrices
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-zinc-400 mb-10 leading-relaxed max-w-3xl mx-auto"
          >
            Shree Vinayak Technologies does not deliver simple software; we
            engineer deep operational frameworks fundamentally altering how
            large institutions process logic and data securely.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 relative z-10 bg-black/40">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="space-y-32">
            {services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                variants={FADE_IN_UP}
                className={`flex flex-col ${idx % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-16 relative`}
              >
                {/* Blur Glow behind specific card */}
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md aspect-square ${service.bgGlow}/5 blur-[120px] rounded-full z-0 pointer-events-none`}
                ></div>

                <div className="w-full lg:w-1/2 relative z-10">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} p-[2px] mb-8 shadow-2xl`}
                  >
                    <div className="w-full h-full bg-[#07070b] rounded-xl flex items-center justify-center">
                      <div
                        className={`text-transparent bg-clip-text bg-gradient-to-br ${service.color}`}
                      >
                        {/* clone element to inject gradient colored SVG strokes (Lucide is stroke) - tricky with tailwind bg-clip, so just color directly */}
                        <div className="text-white"> {service.icon} </div>
                      </div>
                    </div>
                  </div>

                  <h2 className="text-4xl font-bold mb-6 text-white tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                    {service.desc}
                  </p>

                  <div className="space-y-4">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-3">
                        <Binary size={18} className="text-zinc-500" />
                        <span className="text-zinc-300 font-medium">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12">
                    <Link
                      href={`/#contact`}
                      className="inline-flex items-center gap-2 group text-white font-semibold"
                    >
                      <span className="border-b border-transparent group-hover:border-white transition-colors pb-1 uppercase text-sm tracking-widest">
                        Deploy Ecosystem
                      </span>
                      <ChevronRight
                        size={18}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>

                <div className="w-full lg:w-1/2 relative z-10 group">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-card border-white/10 p-2 shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02]">
                    <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="w-full h-full bg-[#030305] rounded-2xl relative overflow-hidden flex flex-col p-6">
                      {/* Decorative abstraction of the service */}
                      <div className="flex-1 flex items-center justify-center relative">
                        <div
                          className={`absolute inset-0 bg-gradient-to-tr ${service.color} opacity-20`}
                        ></div>
                        <div className="w-48 h-48 border border-white/10 rounded-full flex items-center justify-center relative z-10 p-8 mix-blend-screen backdrop-blur-md">
                          <div className="absolute inset-x-0 h-[1px] bg-white/20 top-1/2"></div>
                          <div className="absolute inset-y-0 w-[1px] bg-white/20 left-1/2"></div>
                          <div className="w-full h-full border border-white/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                        </div>
                      </div>
                      <div className="mt-4 border-t border-white/10 pt-4 font-mono text-xs text-zinc-500 tracking-widest uppercase flex justify-between">
                        <span>Module: {service.id}</span>
                        <span className="text-emerald-500 line-through">
                          ENCRYPTED
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Layer */}
      <section className="py-24 border-t border-white/10 text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Transition to Tier-1 Architecture?
          </h2>
          <p className="text-xl text-zinc-400 mb-10">
            We integrate deep technical prowess with administrative insight.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-3 group rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white px-10 py-5 font-bold text-lg transition-transform hover:-translate-y-1 shadow-[0_0_40px_rgba(0,210,255,0.25)] hover:shadow-[0_0_50px_rgba(0,210,255,0.45)]"
          >
            Require Immediate Implementation{" "}
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}

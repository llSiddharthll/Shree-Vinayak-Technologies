"use client";

import { motion } from "framer-motion";
import { Shield, Hexagon, Network, Eye, Target, Map } from "lucide-react";
import Image from "next/image";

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
        <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#00d2ff]/10 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-zinc-300 font-semibold text-sm mb-6 tracking-wide uppercase"
          >
            <Hexagon size={16} className="text-[#00d2ff]" /> Organizational
            Identity
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight"
          >
            Engineering the{" "}
            <span className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] bg-clip-text text-transparent">
              Digital Backbone
            </span>{" "}
            of the Nation.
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
              className="glass-card p-12 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 text-[#00d2ff]/10 group-hover:text-[#00d2ff]/20 transition-colors">
                <Target size={120} />
              </div>
              <motion.div
                variants={FADE_UP}
                className="w-14 h-14 rounded-xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center mb-8"
              >
                <Target size={28} className="text-[#00d2ff]" />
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
              className="glass-card p-12 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 text-[#3a7bd5]/10 group-hover:text-[#3a7bd5]/20 transition-colors">
                <Eye size={120} />
              </div>
              <motion.div
                variants={FADE_UP}
                className="w-14 h-14 rounded-xl bg-[#3a7bd5]/10 border border-[#3a7bd5]/30 flex items-center justify-center mb-8"
              >
                <Eye size={28} className="text-[#3a7bd5]" />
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
            <div className="w-24 h-1 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] mx-auto rounded-full"></div>
          </motion.div>

          <div className="space-y-12 border-l-2 border-[#00d2ff]/20 pl-8 ml-4 relative">
            <div className="absolute w-4 h-4 bg-[#00d2ff] rounded-full left-[-9px] top-2 shadow-[0_0_15px_#00d2ff]"></div>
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

            <div className="absolute w-4 h-4 bg-[#00d2ff] rounded-full left-[-9px] top-[140px] shadow-[0_0_15px_#00d2ff]"></div>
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

            <div className="absolute w-4 h-4 bg-[#00d2ff] rounded-full left-[-9px] top-[280px] shadow-[0_0_15px_#00d2ff]"></div>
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

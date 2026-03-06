"use client";

import ContactForm from "@/components/ContactForm";
import { TECH_LOGOS } from "@/components/TechLogos";
import {
  Building2,
  Network,
  ShieldCheck,
  DatabaseZap,
  ChevronRight,
  Hexagon,
  ArrowRight,
  Server,
  CloudCog,
  Cpu,
  Users,
  Award,
  Zap,
  Globe,
  BarChart3,
  Lock,
  Headphones,
  CheckCircle2,
  Star,
  Quote,
  Laptop,
  Cog,
  TrendingUp,
  Clock,
  Target,
  Layers,
} from "lucide-react";
import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

// ── Animation variants ──
const FADE_UP = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, duration: 1, bounce: 0.3 },
  },
};

const STAGGER = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const FADE_IN = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
};

// ── Data ──
const SERVICES = [
  {
    icon: Building2,
    title: "Public Sector Solutions",
    description:
      "Mission-critical, compliant infrastructure deployment customized for federal and state government regulations across India.",
    features: ["NIC Compliance", "DigiLocker Integration", "e-Governance"],
  },
  {
    icon: Network,
    title: "Enterprise Architecture",
    description:
      "Scalable hybrid infrastructure engineered to accelerate digital modernization across global corporate entities.",
    features: ["Hybrid Cloud", "Microservices", "API Gateway"],
  },
  {
    icon: ShieldCheck,
    title: "Cyber Defense",
    description:
      "Zero-trust networks and SOC operations operating as absolute shields against advanced persistent threat actors.",
    features: ["SIEM/SOAR", "Zero Trust", "Threat Intel"],
  },
  {
    icon: DatabaseZap,
    title: "Data Engineering",
    description:
      "Enterprise-grade data pipelines and analytics platforms processing petabytes of critical government data daily.",
    features: ["ETL Pipelines", "Data Lakes", "Real-time Analytics"],
  },
  {
    icon: CloudCog,
    title: "Cloud Infrastructure",
    description:
      "Multi-cloud orchestration with AWS, Azure, and GCP — optimized for government-grade workloads with maximum uptime.",
    features: ["Multi-Cloud", "IaC", "Auto-Scaling"],
  },
  {
    icon: Laptop,
    title: "Custom Software Dev",
    description:
      "Bespoke application development with modern tech stacks, from citizen portals to internal ERP systems.",
    features: ["Agile Dev", "CI/CD", "DevSecOps"],
  },
];

const STATS = [
  { value: "99.99%", label: "Uptime SLA", icon: Zap },
  { value: "150+", label: "Govt & Pvt Clients", icon: Users },
  { value: "ISO", label: "27001 Certified", icon: Award },
  { value: "24/7", label: "SecOps Support", icon: Headphones },
  { value: "₹500Cr+", label: "Projects Delivered", icon: TrendingUp },
  { value: "12+", label: "Years of Excellence", icon: Clock },
];

const CLIENTS = [
  "Ministry of IT & Electronics",
  "Rajasthan State Gov",
  "BSNL",
  "Indian Railways",
  "DRDO",
  "NIC",
  "Power Grid Corp",
  "ONGC",
  "State Bank of India",
  "Tata Consultancy",
  "Infosys Limited",
  "Wipro Technologies",
];

const TESTIMONIALS = [
  {
    name: "Rajesh Kumar Sharma",
    role: "Director of IT, Rajasthan State Government",
    text: "Shree Vinayak Technologies transformed our entire digital infrastructure. The migration from legacy systems was seamless, and their team's expertise in government compliance is unmatched.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    role: "CTO, Aravali FinTech Solutions",
    text: "Their cybersecurity implementation saved us from multiple sophisticated attacks. The 24/7 SOC monitoring gives us complete peace of mind. Truly world-class service.",
    rating: 5,
  },
  {
    name: "Anil Verma",
    role: "Project Manager, National Informatics Centre",
    text: "We've partnered with SVT for over 5 years on critical e-Governance projects. Their consistency, reliability, and innovative approach to problem-solving sets them apart.",
    rating: 5,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Assessment",
    description:
      "Deep analysis of existing infrastructure, pain points, and business objectives to craft a targeted transformation roadmap.",
    icon: Target,
  },
  {
    step: "02",
    title: "Architecture & Planning",
    description:
      "Blueprint creation with detailed technology stack selection, compliance mapping, and migration strategies.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Implementation & Deployment",
    description:
      "Agile-driven execution with continuous testing, zero-downtime deployments, and real-time progress dashboards.",
    icon: Cog,
  },
  {
    step: "04",
    title: "Monitoring & Optimization",
    description:
      "24/7 proactive monitoring with AI-driven insights, performance tuning, and quarterly architecture reviews.",
    icon: BarChart3,
  },
];

const TECH_STACK = [
  "AWS GovCloud",
  "Microsoft Azure",
  "Google Cloud",
  "Kubernetes",
  "Docker",
  "Terraform",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Kafka",
  "Elasticsearch",
  "Grafana",
  "Prometheus",
  "Jenkins",
  "GitLab CI",
  "Ansible",
];

export default function Home() {
  return (
    <>
      {/* ╔═══════════════════════════════════════════════════╗
          ║               HERO SECTION                       ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="hero-blob blob-1"></div>
        <div className="hero-blob blob-2"></div>
        <div className="hero-blob blob-3"></div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,107,0,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07070b] pointer-events-none" />

        <motion.div
          initial="hidden"
          animate="show"
          variants={STAGGER}
          className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center max-w-5xl"
        >
          <motion.div
            variants={FADE_UP}
            className="section-badge mb-8 shadow-[0_0_20px_rgba(255,107,0,0.15)]"
          >
            <Hexagon size={16} /> Advanced IT Infrastructure
          </motion.div>

          <motion.h1
            variants={FADE_UP}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.05]"
          >
            Empowering{" "}
            <span className="gradient-text drop-shadow-lg">Bharat&apos;s</span>{" "}
            <br className="hidden md:block" />
            Digital Ecosystem
          </motion.h1>

          <motion.p
            variants={FADE_UP}
            className="text-xl md:text-2xl text-zinc-400 max-w-3xl mb-12 leading-relaxed"
          >
            Delivering mission-critical, highly secure, and intrinsically
            scalable IT solutions designed exclusively for India&apos;s
            demanding public and private sector domains.
          </motion.p>

          <motion.div
            variants={FADE_UP}
            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
          >
            <Link href="#contact" className="gradient-btn group rounded-xl">
              Partner With Us
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </Link>
            <Link
              href="/services"
              className="group rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#FF6B00]/20 backdrop-blur-sm text-white px-8 py-4 font-bold text-lg flex items-center justify-center gap-3 transition-all"
            >
              Explore Domains
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={FADE_UP}
            className="mt-16 flex flex-wrap justify-center items-center gap-6 text-zinc-500 text-sm"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#FF9933]" /> ISO 27001
              Certified
            </span>
            <span className="w-1 h-1 bg-zinc-600 rounded-full hidden sm:block" />
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#FF9933]" /> CMMI Level 5
            </span>
            <span className="w-1 h-1 bg-zinc-600 rounded-full hidden sm:block" />
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#FF9933]" /> STQC
              Empanelled
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║         TRUSTED-BY TICKER / MARQUEE              ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-10 border-y border-white/5 bg-[#07070b]/80 relative z-10 overflow-hidden">
        <div className="text-center mb-6">
          <span className="text-xs uppercase tracking-[0.3em] text-zinc-500 font-semibold">
            Trusted by leading organizations
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#07070b] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#07070b] to-transparent z-10" />
          <div className="marquee-track">
            {[...CLIENTS, ...CLIENTS].map((client, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-8 py-3 mx-3 rounded-lg border border-white/5 bg-white/[0.02] whitespace-nowrap"
              >
                <Globe size={16} className="text-[#FF6B00] shrink-0" />
                <span className="text-zinc-400 text-sm font-medium">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║             STATS SECTION                        ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-6 text-center group hover:border-[#FF6B00]/20 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon size={20} className="text-[#FF9933]" />
                </div>
                <div className="counter-number text-3xl md:text-4xl">
                  {stat.value}
                </div>
                <span className="text-xs text-[#FF9933] uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           CORE SPECIALTIES                       ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="section-badge mb-6 inline-flex">
              <Hexagon size={14} /> What We Do
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              Our Core <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Robust architectures powering modern governance and corporate
              dominance, blending high performance with extreme compliance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card p-10 group relative overflow-hidden hover:border-[#FF6B00]/20 transition-all"
              >
                {/* Bottom accent line */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#FF6B00] to-[#FF9933] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />

                <div className="icon-box mb-8">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs px-3 py-1 rounded-full bg-[#FF6B00]/8 border border-[#FF6B00]/20 text-[#FF9933] font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#FF9933] font-semibold hover:text-white transition-colors uppercase tracking-widest text-sm group"
            >
              View All Services{" "}
              <ChevronRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║          FEATURE HIGHLIGHT                       ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-24 relative z-10 bg-black/40 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-badge mb-6 inline-flex">
                <Lock size={14} /> Infrastructure
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
                Built for Uncompromising{" "}
                <span className="gradient-text">Scale & Security</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
                Our methodologies embrace native cloud designs merged directly
                with heavily compliant on-premise realities inside government
                and enterprise facilities across India.
              </p>

              <div className="space-y-8">
                {[
                  {
                    icon: Server,
                    title: "High-Availability Clusters",
                    desc: "Deploying cluster-based failovers to assure zero downtime across sensitive data endpoints with automatic disaster recovery.",
                  },
                  {
                    icon: CloudCog,
                    title: "Omni-Cloud Interoperability",
                    desc: "Seamless integration into AWS GovCloud and Azure Private networking with NIC and MeghRaj cloud compliance.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "End-to-End Encryption",
                    desc: "AES-256 encryption at rest, TLS 1.3 in transit, with hardware security modules for key management.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-4 items-start group"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#FF6B00]/15 flex items-center justify-center shrink-0 border border-[#FF6B00]/30 group-hover:border-[#FF9933]/50 transition-colors">
                      <item.icon size={20} className="text-[#FF9933]" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-zinc-400">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00] to-[#FF9933] blur-[120px] opacity-15 rounded-full" />
              <div className="glass-card p-2 border-white/20 ml-auto mr-auto lg:mr-0 aspect-square md:aspect-video lg:aspect-square flex flex-col justify-center max-w-[500px]">
                {/* Server Dashboard Mock */}
                <div className="w-full h-full bg-[#07070b] rounded-xl border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                    <Cpu className="text-[#FF6B00]" />
                    <span className="font-mono text-sm tracking-widest text-[#FF9933]">
                      SYSTEM TELEMETRY // GOV-NODE-01
                    </span>
                    <div className="ml-auto flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-emerald-400 font-mono">
                        LIVE
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4 font-mono text-sm text-zinc-500 flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">CPU Usage</span>
                      <span className="text-emerald-400">12.4%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div className="w-[12%] h-full bg-emerald-400 rounded-full" />
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-zinc-300">Memory Allocation</span>
                      <span className="text-[#FF9933]">67.8%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div className="w-[68%] h-full bg-gradient-to-r from-[#FF6B00] to-[#FF9933] rounded-full" />
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-zinc-300">Data Transfer (E-E)</span>
                      <span className="text-[#FF9933]">Encrypted</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div className="w-full h-full bg-[#FF6B00] rounded-full" />
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="text-zinc-300">
                        Active Threats Blocked
                      </span>
                      <span className="text-red-400">4,302</span>
                    </div>

                    <div className="mt-6 flex gap-1 w-full items-end h-16">
                      {Array.from({ length: 24 }).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: ["20%", "100%", "30%"] }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.08,
                            ease: "easeInOut",
                          }}
                          className="w-full bg-gradient-to-t from-[#FF6B00] to-transparent rounded-t-sm opacity-50"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           HOW WE WORK (PROCESS)                  ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="section-badge mb-6 inline-flex">
              <Cog size={14} /> Our Process
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              How We <span className="gradient-text">Deliver Excellence</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              A battle-tested 4-phase methodology refined over 12+ years of
              mission-critical deployments.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-24 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#FF6B00]/30 via-[#FF9933]/30 to-[#FF6B00]/30" />

            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center group"
              >
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 mb-8 group-hover:border-[#FF9933]/50 group-hover:bg-[#FF6B00]/15 transition-all">
                  <step.icon size={32} className="text-[#FF9933]" />
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF9933] flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           WHY CHOOSE US                          ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-24 relative z-10 bg-gradient-to-b from-[#07070b] via-[#0d0d12] to-[#07070b] border-y border-white/5">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="section-badge mb-6 inline-flex">
              <Star size={14} /> Why SVT
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              Why <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              What sets Shree Vinayak Technologies apart in the competitive
              landscape of IT services.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Government Empanelled",
                desc: "Certified and empanelled with NIC, STQC, and multiple state IT departments, ensuring complete regulatory alignment.",
              },
              {
                icon: Users,
                title: "350+ Expert Engineers",
                desc: "A powerhouse team of certified architects, security specialists, and DevOps engineers with deep domain expertise.",
              },
              {
                icon: Globe,
                title: "Pan-India Presence",
                desc: "Offices across Jaipur, Delhi, Mumbai, Bangalore, and Hyderabad with on-ground support teams in 18 states.",
              },
              {
                icon: Lock,
                title: "Security-First DNA",
                desc: "Built-in VAPT, SOC operations, and compliance audits at every stage. We don't bolt on security — we begin with it.",
              },
              {
                icon: Zap,
                title: "Rapid Deployment",
                desc: "Proprietary CI/CD pipelines and IaC templates that cut deployment times by 60% compared to industry averages.",
              },
              {
                icon: Headphones,
                title: "Dedicated Support",
                desc: "Round-the-clock NOC and SOC with SLA-backed response times. Your critical systems never stop, neither do we.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-5 p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:border-[#FF6B00]/20 hover:bg-[#FF6B00]/[0.03] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF6B00]/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <item.icon size={24} className="text-[#FF9933]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           TECHNOLOGY STACK                       ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="section-badge mb-6 inline-flex">
              <Cpu size={14} /> Tech Stack
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              Technologies We <span className="gradient-text">Master</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Enterprise-grade tools and platforms we leverage for building
              resilient solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {TECH_STACK.map((tech, i) => {
              const LogoComponent = TECH_LOGOS[tech];
              return (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="glass-card p-4 text-center hover:border-[#FF6B00]/30 transition-all cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    {LogoComponent ? (
                      <LogoComponent />
                    ) : (
                      <Hexagon size={16} className="text-[#FF9933]" />
                    )}
                  </div>
                  <span className="text-xs font-medium text-zinc-300">
                    {tech}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           TESTIMONIALS                           ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-32 relative z-10 bg-black/30 border-y border-white/5 overflow-hidden">
        <div className="absolute top-[50%] right-[-5%] w-[400px] h-[400px] bg-[#FF6B00]/5 blur-[120px] rounded-full" />
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="section-badge mb-6 inline-flex">
              <Quote size={14} /> Client Stories
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 mt-4">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Real stories from real partners who trust us with their critical
              infrastructure.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-8 relative group hover:border-[#FF6B00]/20 transition-all"
              >
                {/* Quote mark */}
                <div className="absolute top-6 right-6 text-[#FF6B00]/10 text-6xl font-serif leading-none">
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="text-[#FF9933] fill-[#FF9933]"
                    />
                  ))}
                </div>

                <p className="text-zinc-300 leading-relaxed mb-8 text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#FF9933] flex items-center justify-center text-white font-bold text-lg">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">{t.name}</h5>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           CTA BANNER                             ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-[#FF6B00]/20 bg-gradient-to-br from-[#FF6B00]/10 via-[#0d0d12] to-[#FF9933]/10 p-12 md:p-20 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B00]/5 to-[#FF9933]/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-[#FF6B00]/50 to-transparent" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-[#FF9933]/50 to-transparent" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
                Ready to Transform Your{" "}
                <span className="gradient-text">Digital Infrastructure?</span>
              </h2>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                Join 150+ organizations that have already elevated their IT
                capabilities with Shree Vinayak Technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center">
                <Link href="#contact" className="gradient-btn rounded-xl group">
                  Schedule a Consultation
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#FF6B00]/20 text-white px-8 py-4 font-bold text-lg flex items-center justify-center gap-3 transition-all"
                >
                  View Our Portfolio
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════════╗
          ║           CONTACT SECTION                        ║
          ╚═══════════════════════════════════════════════════╝ */}
      <section id="contact" className="py-32 relative z-10 overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-[#FF6B00]/8 blur-[150px] rounded-full" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <span className="section-badge mb-6 inline-flex">
                <Hexagon size={14} /> Get in Touch
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1] mt-4">
                Initiate <span className="gradient-text">Digital Velocity</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-10 leading-relaxed">
                Connect directly with our senior architectural board to analyze
                your technological roadmap and engineer your compliant
                infrastructure.
              </p>

              <div className="space-y-6 text-zinc-300">
                {[
                  {
                    icon: Hexagon,
                    title: "Direct Advisory",
                    desc: "Tier-3 Strategy Sessions",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Compliant Engagements",
                    desc: "Subject to Gov NDA and Clearances",
                  },
                  {
                    icon: Clock,
                    title: "Fast Turnaround",
                    desc: "Response within 24 business hours",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center relative group">
                      <div className="absolute inset-0 bg-[#FF6B00] rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity" />
                      <item.icon
                        size={24}
                        className="text-[#FF9933] relative z-10"
                      />
                    </div>
                    <div>
                      <h5 className="font-bold text-white">{item.title}</h5>
                      <p className="text-sm text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

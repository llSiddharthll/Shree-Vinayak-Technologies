"use client";

import ContactForm from "@/components/ContactForm";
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
  Lock,
  Globe,
  BarChart3,
  Users,
  Award,
  Clock,
  CheckCircle2,
  Sparkles,
  Zap,
  Layers,
  GitBranch,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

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

  const capabilities = [
    {
      icon: Building2,
      title: "Public Sector Solutions",
      description:
        "Mission-critical, FedRAMP-compliant infrastructure deployment customized for federal, state, and local government regulations.",
      features: ["FedRAMP High/Moderate", "IL5 Compliance", "CJIS Security"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Network,
      title: "Enterprise Architecture",
      description:
        "Scalable hybrid infrastructures engineered to accelerate digital transformation across Fortune 500 and global corporate entities.",
      features: [
        "Multi-Cloud Mesh",
        "SD-WAN Integration",
        "Legacy Modernization",
      ],
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: ShieldCheck,
      title: "Cyber Defense",
      description:
        "Zero-trust network architecture with 24/7 SOC operations providing impenetrable shields against advanced persistent threats.",
      features: [
        "Zero Trust Architecture",
        "Threat Intelligence",
        "Incident Response",
      ],
      gradient: "from-red-500 to-orange-500",
    },
    {
      icon: DatabaseZap,
      title: "Data Intelligence",
      description:
        "High-velocity data processing and analytics platforms designed for real-time decision-making in sensitive environments.",
      features: ["Real-time Analytics", "Data Governance", "ML Operations"],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: CloudCog,
      title: "Cloud-Native Solutions",
      description:
        "Kubernetes-native deployments optimized for hybrid and multi-cloud environments with automated scaling and failover.",
      features: ["K8s Orchestration", "Service Mesh", "GitOps Workflows"],
      gradient: "from-indigo-500 to-blue-500",
    },
    {
      icon: Lock,
      title: "Compliance Automation",
      description:
        "Automated compliance monitoring and reporting frameworks ensuring continuous adherence to regulatory requirements.",
      features: ["Continuous Monitoring", "Audit Automation", "Policy-as-Code"],
      gradient: "from-amber-500 to-yellow-500",
    },
  ];

  const stats = [
    { value: "99.99%", label: "Uptime SLA", icon: Clock, suffix: "" },
    {
      value: "150+",
      label: "Gov & Enterprise Clients",
      icon: Building2,
      suffix: "",
    },
    { value: "ISO 27001", label: "Certified", icon: Award, suffix: "" },
    { value: "24/7", label: "Tier-3 SOC Support", icon: Users, suffix: "" },
    { value: "10+", label: "Years of Excellence", icon: Sparkles, suffix: "" },
    {
      value: "100%",
      label: "Compliance Success",
      icon: CheckCircle2,
      suffix: "",
    },
  ];

  const trustIndicators = [
    "FedRAMP Authorized",
    "DoD Impact Level 5",
    "CJIS Security Policy",
    "HIPAA Compliant",
    "GDPR Ready",
    "SOC 2 Type II",
  ];

  return (
    <>
      {/* Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
        aria-label="Hero section"
      >
        <div className="hero-blob blob-1" aria-hidden="true"></div>
        <div className="hero-blob blob-2" aria-hidden="true"></div>

        {/* Animated grid overlay */}
        <div
          className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h60v60H0z" fill="none"/%3E%3Cpath d="M0 0h60v1H0zM0 59h60v1H0zM0 0h1v60H0zM59 0h1v60h-1z" fill="rgba(0,210,255,0.1)"/%3E%3C/svg%3E')] opacity-20 pointer-events-none`}
        ></div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10"
          aria-hidden="true"
        />

        <motion.div
          initial="hidden"
          animate="show"
          variants={STAGGER}
          className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center max-w-5xl"
        >
          <motion.div
            variants={FADE_UP}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 text-[#00d2ff] font-semibold text-sm mb-8 tracking-wide uppercase shadow-[0_0_20px_rgba(0,210,255,0.2)] backdrop-blur-sm"
            role="status"
            aria-label="Service status: Advanced IT Infrastructure"
          >
            <Hexagon size={16} aria-hidden="true" /> Advanced IT Infrastructure
          </motion.div>

          <motion.h1
            variants={FADE_UP}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]"
          >
            <span className="sr-only">Empowering </span>
            <span className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] bg-clip-text text-transparent drop-shadow-lg">
              Government
            </span>{" "}
            <br className="hidden md:block" /> & Enterprise Ecosystems
          </motion.h1>

          <motion.p
            variants={FADE_UP}
            className="text-xl md:text-2xl text-zinc-400 max-w-3xl mb-12 leading-relaxed"
          >
            Delivering mission-critical, highly secure, and intrinsically
            scalable IT solutions designed exclusively for demanding public and
            private sector domains.
          </motion.p>

          <motion.div
            variants={FADE_UP}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <Link
              href="#contact"
              className="group rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white px-8 py-4 font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,210,255,0.4)] focus:outline-none focus:ring-2 focus:ring-[#00d2ff] focus:ring-offset-2 focus:ring-offset-black"
              aria-label="Partner With Us - Start your digital transformation journey"
            >
              Partner With Us
              <ArrowRight
                className="group-hover:translate-x-1 transition-transform"
                size={20}
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services"
              className="group rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-sm text-white px-8 py-4 font-bold text-lg flex items-center justify-center gap-3 transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
              aria-label="Explore Domains - View our services and capabilities"
            >
              Explore Domains
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={FADE_UP}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {trustIndicators.map((indicator) => (
              <span
                key={indicator}
                className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full text-sm text-zinc-300 border border-white/10"
              >
                {indicator}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-[#00d2ff] rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats/Ticker Section - Enhanced */}
      <section
        className="py-16 border-y border-white/10 bg-[#07070b]/60 relative z-10"
        aria-label="Key statistics"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <Icon
                    className="w-8 h-8 text-[#00d2ff]/50 mb-3 group-hover:text-[#00d2ff] transition-colors"
                    aria-hidden="true"
                  />
                  <span className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#00d2ff] uppercase tracking-wider font-semibold">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Capabilities - Enhanced Grid */}
      <section className="py-32 relative z-10" aria-label="Core capabilities">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-[#00d2ff] font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Expertise
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Comprehensive{" "}
              <span className="text-[#00d2ff]">Enterprise-Grade</span> Solutions
            </h2>
            <p className="text-zinc-400 text-lg">
              Robust architectures powering modern governance and corporate
              dominance, blending high performance with extreme compliance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={capability.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="glass-card p-8 group relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${capability.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>

                  <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/10 flex items-center justify-center text-[#00d2ff] mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <Icon size={32} aria-hidden="true" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-white">
                    {capability.title}
                  </h3>

                  <p className="text-zinc-400 leading-relaxed mb-6">
                    {capability.description}
                  </p>

                  <ul
                    className="space-y-2"
                    aria-label={`${capability.title} features`}
                  >
                    {capability.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-zinc-500"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-[#00d2ff] shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[#00d2ff] font-semibold hover:text-white transition-colors uppercase tracking-widest text-sm group"
              aria-label="View all services and capabilities"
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

      {/* Feature Highlighting - Enhanced */}
      <section
        className="py-24 relative z-10 bg-black/40 border-y border-white/5"
        aria-label="Technology features"
      >
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#00d2ff] font-semibold text-sm uppercase tracking-wider mb-4 block">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Built for Uncompromising{" "}
                <span className="text-[#00d2ff]">Scale & Security</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                Our methodologies embrace native cloud designs merged directly
                with heavily compliant on-premise realities inside government
                facilities, ensuring zero compromise on performance or security.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Server,
                    title: "High-Availability Architecture",
                    description:
                      "Deploying cluster-based failovers with 99.99% uptime guarantee across sensitive data endpoints.",
                    features: [
                      "Active-Active Clustering",
                      "Automated Failover",
                      "Disaster Recovery",
                    ],
                  },
                  {
                    icon: CloudCog,
                    title: "Omni-Cloud Interoperability",
                    description:
                      "Seamless integration into AWS GovCloud, Azure Government, and private cloud environments.",
                    features: [
                      "Multi-Cloud Orchestration",
                      "Hybrid Connectivity",
                      "Cloud-Agnostic Design",
                    ],
                  },
                  {
                    icon: Layers,
                    title: "Zero-Trust Security Model",
                    description:
                      "Comprehensive security framework with continuous verification and micro-segmentation.",
                    features: [
                      "Identity-First Security",
                      "Micro-segmentation",
                      "Continuous Monitoring",
                    ],
                  },
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="flex gap-4 items-start p-4 rounded-xl hover:bg-white/5 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-[#00d2ff]/20 flex items-center justify-center shrink-0 border border-[#00d2ff]/30 group-hover:scale-110 transition-transform">
                          <Icon
                            size={20}
                            className="text-[#00d2ff]"
                            aria-hidden="true"
                          />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white mb-2">
                            {feature.title}
                          </h4>
                          <p className="text-zinc-400 mb-2">
                            {feature.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {feature.features.map((feat) => (
                              <span
                                key={feat}
                                className="text-xs px-2 py-1 bg-white/5 rounded-full text-zinc-500"
                              >
                                {feat}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] blur-[120px] opacity-20 rounded-full"></div>
              <div className="glass-card p-2 border-white/20 ml-auto mr-auto lg:mr-0 aspect-square md:aspect-video lg:aspect-square flex flex-col justify-center max-w-[500px]">
                {/* Enhanced Dashboard UI */}
                <div className="w-full h-full bg-[#07070b] rounded-xl border border-white/10 p-6 flex flex-col relative overflow-hidden">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Cpu className="text-[#00d2ff]" aria-hidden="true" />
                      <span className="font-mono text-sm tracking-widest text-[#00d2ff]">
                        SYSTEM TELEMETRY
                      </span>
                    </div>
                    <span className="px-2 py-1 bg-green-500/10 text-blue-400 text-xs rounded-full border border-green-500/20">
                      SECURE • ENCRYPTED
                    </span>
                  </div>

                  <div className="space-y-4 font-mono text-sm text-zinc-500 flex-1">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-zinc-300">CPU Usage</span>
                        <span className="text-emerald-400 font-mono">
                          12.4%
                        </span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "12%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-emerald-400 rounded-full"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-zinc-300">Memory Usage</span>
                        <span className="text-blue-400 font-mono">
                          8.2 GB / 32 GB
                        </span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "26%" }}
                          transition={{ duration: 1, delay: 0.6 }}
                          className="h-full bg-blue-400 rounded-full"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-zinc-300">
                          Network Throughput
                        </span>
                        <span className="text-[#00d2ff] font-mono">
                          2.4 Gbps
                        </span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "80%" }}
                          transition={{ duration: 1, delay: 0.7 }}
                          className="h-full bg-[#00d2ff] rounded-full"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-white/10">
                      <span className="text-zinc-300">
                        Active Threats Blocked
                      </span>
                      <span className="text-red-400 font-mono text-xl">
                        4,302
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">Security Posture</span>
                      <span className="text-blue-400">Strong</span>
                    </div>

                    {/* Animated network activity */}
                    <div className="mt-6">
                      <span className="text-zinc-300 text-xs mb-2 block">
                        Network Activity
                      </span>
                      <div className="flex gap-1 h-16 items-end">
                        {Array.from({ length: 30 }).map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{
                              height: [10, Math.random() * 60 + 10, 10],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.1,
                              ease: "easeInOut",
                            }}
                            className="w-full bg-gradient-to-t from-[#00d2ff] to-cyan-400 rounded-t-sm"
                            style={{ height: 10 }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Status indicators */}
                  <div className="mt-4 flex gap-2 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-zinc-500">Active</span>
                    </div>
                    <div className="flex items-center gap-1 ml-4">
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                      <span className="text-xs text-zinc-500">Encrypted</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance Section - New */}
      <section
        className="py-24 relative z-10"
        aria-label="Trust and compliance"
      >
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Trusted by{" "}
              <span className="text-[#00d2ff]">Industry Leaders</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Our solutions meet the most stringent security and compliance
              requirements across government and enterprise sectors.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "FedRAMP", icon: ShieldCheck, level: "High Impact" },
              { name: "DoD IL5", icon: Lock, level: "Impact Level 5" },
              { name: "ISO 27001", icon: Award, level: "Certified" },
              { name: "SOC 2 Type II", icon: CheckCircle2, level: "Compliant" },
            ].map((compliance, index) => {
              const Icon = compliance.icon;
              return (
                <motion.div
                  key={compliance.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00d2ff]/20 to-[#3a7bd5]/20 flex items-center justify-center border border-[#00d2ff]/30">
                    <Icon size={32} className="text-[#00d2ff]" />
                  </div>
                  <h3 className="font-bold text-white text-lg">
                    {compliance.name}
                  </h3>
                  <p className="text-sm text-zinc-500">{compliance.level}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section - Enhanced */}
      <section
        id="contact"
        className="py-32 relative z-10 overflow-hidden"
        aria-label="Contact section"
      >
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-[#00d2ff]/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#3a7bd5]/10 blur-[150px] rounded-full"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <span className="text-[#00d2ff] font-semibold text-sm uppercase tracking-wider mb-4 block">
                Get Started
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
                Initiate{" "}
                <span className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] bg-clip-text text-transparent">
                  Digital Velocity
                </span>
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
                    description: "Tier-3 Strategy Sessions",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Compliant Engagements",
                    description: "Subject to Gov NDA and Clearances",
                  },
                  {
                    icon: Clock,
                    title: "Rapid Response",
                    description: "48-hour initial consultation",
                  },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center relative group-hover:scale-110 transition-transform">
                        <div className="absolute inset-0 bg-[#00d2ff] rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity"></div>
                        <Icon
                          size={24}
                          className="text-[#00d2ff] relative z-10"
                        />
                      </div>
                      <div>
                        <h5 className="font-bold text-white">{item.title}</h5>
                        <p className="text-sm text-zinc-500">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-black bg-gradient-to-br from-[#00d2ff] to-[#3a7bd5] flex items-center justify-center text-white font-bold text-sm"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-zinc-500">
                  <span className="text-white font-bold">100+</span> trusted
                  partners
                </p>
              </div>
            </motion.div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Schema markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Your Company Name",
            description:
              "Advanced IT Infrastructure for Government & Enterprise",
            url: "https://yourdomain.com",
            logo: "https://yourdomain.com/logo.png",
            sameAs: [
              "https://linkedin.com/company/yourcompany",
              "https://twitter.com/yourcompany",
            ],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+1-800-XXX-XXXX",
              contactType: "customer service",
              availableLanguage: ["English"],
            },
          }),
        }}
      />
    </>
  );
}

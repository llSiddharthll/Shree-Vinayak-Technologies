"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions";
import { SendHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error";
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const result = await submitContact(formData);

    if (result?.error) {
      setMessage({ text: result.error, type: "error" });
    } else if (result?.success) {
      setMessage({ text: result.success, type: "success" });
      (e.target as HTMLFormElement).reset();
    }

    setLoading(false);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass-card p-10 md:p-12 shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#FF6B00]/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#FF9933]/5 blur-[80px] rounded-full pointer-events-none" />

      <h3 className="text-2xl font-bold text-white mb-2">Get in Touch</h3>
      <p className="text-zinc-400 text-sm mb-8">
        Fill out the form and our team will get back within 24 hours.
      </p>

      {message && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 mb-8 rounded-lg border ${
            message.type === "success"
              ? "bg-[#FF6B00]/10 border-[#FF6B00]/30 text-[#FF9933]"
              : "bg-[#f43f5e]/10 border-red-500/30 text-red-500"
          }`}
        >
          {message.text}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              className="glass-input"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              className="glass-input"
              placeholder="you@organization.com"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">
              Phone Number
            </label>
            <input
              name="phone"
              type="tel"
              className="glass-input"
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">
              Sector Interest
            </label>
            <select
              name="serviceType"
              className="glass-input appearance-none bg-black/60"
              required
              defaultValue=""
            >
              <option value="" disabled className="text-zinc-500">
                Select sector interest...
              </option>
              <option value="government">Government & Public Sector</option>
              <option value="private_enterprise">
                Private Enterprise Solutions
              </option>
              <option value="cloud_infrastructure">Cloud Infrastructure</option>
              <option value="cybersecurity">Cybersecurity & Compliance</option>
              <option value="custom_software">
                Custom Software Development
              </option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400">
            Project Specifics
          </label>
          <textarea
            name="message"
            className="glass-input min-h-[120px] resize-y"
            placeholder="Detail your operational requirements..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#FF6B00] to-[#FF9933] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(255,107,0,0.3)] transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:transform-none"
        >
          {loading ? "Transmitting..." : "Send Message"}
          {!loading && <SendHorizontal size={20} />}
        </button>
      </form>
    </motion.div>
  );
}

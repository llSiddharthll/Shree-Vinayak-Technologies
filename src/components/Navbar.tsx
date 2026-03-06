"use client";
import Link from "next/link";
import { Hexagon, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 h-[80px] flex items-center transition-all duration-300 ${
        scrolled
          ? "bg-[#07070b]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-bold tracking-tight group"
        >
          <div className="relative">
            <Hexagon
              className="text-[#FF6B00] group-hover:rotate-180 transition-transform duration-500"
              size={28}
            />
            <div className="absolute inset-0 bg-[#FF6B00] blur-lg opacity-0 group-hover:opacity-30 transition-opacity" />
          </div>
          <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9933] bg-clip-text text-transparent">
            Shree Vinayak
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`relative text-sm font-medium transition-colors hover:text-[#FF9933] ${
                pathname === link.path ? "text-white" : "text-zinc-400"
              }`}
            >
              {link.name}
              {pathname === link.path && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#FF9933] rounded-full"
                />
              )}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="bg-gradient-to-r from-[#FF6B00] to-[#FF9933] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:shadow-[0_0_20px_rgba(255,107,0,0.4)] transition-all transform hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[80px] left-0 w-full bg-[#07070b]/95 backdrop-blur-3xl border-b border-white/10 md:hidden flex flex-col p-6 gap-6"
          >
            {links.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium ${
                  pathname === link.path ? "text-[#FF9933]" : "text-zinc-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="bg-gradient-to-r from-[#FF6B00] to-[#FF9933] text-white px-5 py-3 rounded-lg font-semibold text-center mt-4"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

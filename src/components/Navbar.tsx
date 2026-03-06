"use client";
import Link from "next/link";
import { Hexagon, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#07070b]/80 backdrop-blur-xl border-b border-white/10 h-[80px] flex items-center transition-all">
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight group"
        >
          <Hexagon
            className="text-[#00d2ff] group-hover:rotate-180 transition-transform duration-500"
            size={28}
          />
          <span className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] bg-clip-text text-transparent">
            Shree Vinayak
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`text-sm font-medium transition-colors hover:text-[#00d2ff] ${pathname === link.path ? "text-white" : "text-zinc-400"}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all transform hover:-translate-y-0.5"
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
      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-[#07070b]/95 backdrop-blur-3xl border-b border-white/10 md:hidden flex flex-col p-6 gap-6">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-medium ${pathname === link.path ? "text-white" : "text-zinc-400"}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white px-5 py-3 rounded-lg font-semibold text-center mt-4"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}

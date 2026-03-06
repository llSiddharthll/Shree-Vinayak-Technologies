import { Hexagon, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07070b]/50 pt-16 pb-8 relative z-10 w-full mt-auto">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight mb-6"
          >
            <Hexagon className="text-[#00d2ff]" size={28} />
            <span className="bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] bg-clip-text text-transparent">
              SV Tech
            </span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Delivering robust, scalable, and highly secure IT solutions for
            government agencies and enterprise domains globally.
          </p>
        </div>

        <div className="md:col-span-1">
          <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
            Quick Links
          </h4>
          <ul className="space-y-4">
            <li>
              <Link
                href="/about"
                className="text-zinc-400 hover:text-[#00d2ff] text-sm transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="text-zinc-400 hover:text-[#00d2ff] text-sm transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/#contact"
                className="text-zinc-400 hover:text-[#00d2ff] text-sm transition-colors"
              >
                Careers
              </Link>
            </li>
            <li>
              <Link
                href="/#contact"
                className="text-zinc-400 hover:text-[#00d2ff] text-sm transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
            Services
          </h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li className="hover:text-[#00d2ff] transition-colors">
              <Link href="/services">Public Sector IT</Link>
            </li>
            <li className="hover:text-[#00d2ff] transition-colors">
              <Link href="/services">Enterprise Cloud</Link>
            </li>
            <li className="hover:text-[#00d2ff] transition-colors">
              <Link href="/services">Cybersecurity</Link>
            </li>
            <li className="hover:text-[#00d2ff] transition-colors">
              <Link href="/services">Data Engineering</Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-1">
          <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
            Contact Info
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <MapPin className="text-[#00d2ff] shrink-0" size={18} />
              <span className="text-zinc-400 text-sm">
                Level 42, Tech Hub Plaza, Business District
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="text-[#00d2ff] shrink-0" size={18} />
              <span className="text-zinc-400 text-sm">+1 (800) 123-4567</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="text-[#00d2ff] shrink-0" size={18} />
              <span className="text-zinc-400 text-sm">
                contact@svtechnologies.com
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 text-center text-zinc-500 text-sm">
        <p>
          &copy; {new Date().getFullYear()} Shree Vinayak Technologies. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}

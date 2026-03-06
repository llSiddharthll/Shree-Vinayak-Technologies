import {
  Hexagon,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
  Globe,
  Linkedin,
  Twitter,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07070b]/50 relative z-10 w-full mt-auto overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#FF6B00]/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#FF6B00]/5 blur-[80px] rounded-full" />

      <div className="container mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-xl font-bold tracking-tight mb-6 group"
            >
              <Hexagon
                className="text-[#FF6B00] group-hover:rotate-90 transition-transform duration-500"
                size={28}
              />
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF9933] bg-clip-text text-transparent">
                Shree Vinayak Technologies
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-sm">
              Delivering robust, scalable, and highly secure IT solutions for
              government agencies and enterprise domains across India. Trusted
              by 150+ organizations.
            </p>
            <div className="flex gap-3">
              {[Globe, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#FF9933] hover:border-[#FF6B00]/30 hover:bg-[#FF6B00]/10 transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-4">
              {[
                { name: "About Us", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Careers", href: "/#contact" },
                { name: "Contact", href: "/#contact" },
                { name: "Case Studies", href: "/#" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-[#FF9933] text-sm transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
              Services
            </h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              {[
                "Public Sector IT",
                "Enterprise Cloud",
                "Cybersecurity",
                "Data Engineering",
                "AI & Analytics",
              ].map((service) => (
                <li
                  key={service}
                  className="hover:text-[#FF9933] transition-colors"
                >
                  <Link href="/services">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">
              Contact Info
            </h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-[#FF9933]" size={16} />
                </div>
                <span className="text-zinc-400 text-sm">
                  Tower-B, 4th Floor, IT Park,
                  <br />
                  Jaipur, Rajasthan 302017
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center shrink-0">
                  <Phone className="text-[#FF9933]" size={16} />
                </div>
                <span className="text-zinc-400 text-sm">
                  +91 (141) 456-7890
                </span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/10 flex items-center justify-center shrink-0">
                  <Mail className="text-[#FF9933]" size={16} />
                </div>
                <span className="text-zinc-400 text-sm">
                  contact@svtechnologies.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} Shree Vinayak Technologies. All
            rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-[#FF9933] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#FF9933] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#FF9933] transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

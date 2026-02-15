import React from "react";
import Link from "next/link";
import { Github, Linkedin, Twitter, Phone, Mail } from "lucide-react";

const footerLinks = {
  QuickLinks: [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-brand-charcoal border-t border-white/5 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-blue rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">DAURIX SOLUTIONS</span>
            </Link>
            <p className="text-brand-offwhite/60 max-w-sm mb-6">
              Architecting digital excellence through high-performance software,
              SaaS solutions, and digital transformation for enterprise clients.
            </p>
            <div className="flex flex-col gap-2 mb-6">
              <a href="mailto:info@daurixsolutions.com" className="text-brand-offwhite/60 hover:text-brand-blue transition-colors text-sm flex items-center gap-2">
                <Mail size={16} /> info@daurixsolutions.com
              </a>
              <a href="tel:+17039878099" className="text-brand-offwhite/60 hover:text-brand-blue transition-colors text-sm flex items-center gap-2">
                <Phone size={16} /> +1 (703) 987-8099
              </a>
            </div>
            <div className="flex gap-4">
              <Link href="#" className="text-brand-offwhite/40 hover:text-brand-blue transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="text-brand-offwhite/40 hover:text-brand-blue transition-colors">
                <Github size={20} />
              </Link>
              <Link href="#" className="text-brand-offwhite/40 hover:text-brand-blue transition-colors">
                <Twitter size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.QuickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-brand-offwhite/60 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.Legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-brand-offwhite/60 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-brand-offwhite/40 text-sm">
            © 2024 Daurix Solutions. All rights reserved.
          </p>
          <p className="text-brand-offwhite/40 text-xs">
            Crafted with precision for technical excellence.
          </p>
        </div>
      </div>
    </footer>
  );
};

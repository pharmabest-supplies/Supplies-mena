"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Phone, Mail, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Shop All", href: "/#products" },
  { label: "Why Us", href: "/#about" },
  { label: "Prices", href: "/#prices" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg py-2 border-b border-slate-100" : "bg-white py-4 border-b border-slate-100"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center gap-0 group">
            <Image
              src="/logo-pharmabest-supplies.png"
              alt="Pharmabest Supplies"
              width={1800}
              height={270}
              className="h-10 lg:h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-700 hover:text-blue-600 text-[15px] font-semibold transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex flex-col items-end gap-0.5">
              <a
                href="tel:+16474292677"
                className="flex items-center gap-2 text-slate-600 hover:text-blue-600 text-xs font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                (647) 429-2677
              </a>
              <a
                href="mailto:supplies@pharmabest.ca"
                className="flex items-center gap-2 text-slate-600 hover:text-blue-600 text-xs font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                Email Us
              </a>
            </div>
            <a href="/#contact" className="btn-brand !py-2.5 !px-6 !text-[13px] group">
              Get a Quote
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-white z-40 border-t border-slate-100">
          <nav className="flex flex-col p-8 gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-900 text-2xl font-bold hover:text-blue-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-8 mt-4 border-t border-white/10 flex flex-col gap-6">
              <a href="tel:+16474292677" className="flex items-center gap-4 text-slate-600 text-lg font-semibold">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-600" />
                </div>
                (647) 429-2677
              </a>
              <a href="mailto:supplies@pharmabest.ca" className="flex items-center gap-4 text-slate-600 text-lg font-semibold">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                supplies@pharmabest.ca
              </a>
              <a href="/#contact" className="btn-brand !py-4 !text-lg w-full">
                Get a Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

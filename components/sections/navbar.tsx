"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Our Work", href: "#our-work" },
    { label: "What We Do", href: "#what-we-do" },
    { label: "Our Team", href: "#team" },
    { label: "Contact Us", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          {/* Desktop Navigation - Centered with Logo */}
          <div className="hidden lg:flex items-center justify-center gap-12">
            {/* Logo - Centered with menu items */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Inframe Logo"
                width={180}
                height={60}
                className="h-20 w-auto brightness-0 invert"
                priority
              />
            </Link>
            
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-white/80 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile - Logo and Menu Button */}
          <div className="lg:hidden flex items-center justify-between w-full">
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Inframe Logo"
                width={140}
                height={47}
                className="h-12 w-auto brightness-0 invert"
                priority
              />
            </Link>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden bg-black border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-white/80 hover:text-white transition-colors duration-200 text-base font-medium text-center"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

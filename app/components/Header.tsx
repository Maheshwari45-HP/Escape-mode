"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header(): React.JSX.Element {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? "bg-[#110720]/90 backdrop-blur-md border-b border-white/10 py-2" : "bg-transparent py-4"
    }`}>
      <nav className="px-6 py-4">
        <div className="container mx-auto max-w-6xl flex items-center justify-between h-full">

          {/* Logo / Name */}
          <Link 
            href="/" 
            className="text-xl font-semibold text-white hover:text-purple-400 transition-colors"
          >
            Maheshwari Khobare
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
            <li>
              <Link href="/#home" className="text-white hover:text-purple-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/#projects" className="text-white hover:text-purple-400 transition-colors">Cinematic Works</Link>
            </li>
            <li>
              <Link href="/#experience" className="text-white hover:text-purple-400 transition-colors">Experience</Link>
            </li>
            <li>
              <Link href="/#contact" className="text-white hover:text-purple-400 transition-colors">Contact</Link>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#110720]/95 backdrop-blur-md border-b border-white/10 py-4 px-6 flex flex-col gap-4">
            <Link href="/#home" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-purple-400 block py-2 border-b border-white/5">Home</Link>
            <Link href="/#projects" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-purple-400 block py-2 border-b border-white/5">Cinematic Works</Link>
            <Link href="/#experience" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-purple-400 block py-2 border-b border-white/5">Experience</Link>
            <Link href="/#contact" onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-purple-400 block py-2">Contact</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
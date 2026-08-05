"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, Shield, GraduationCap } from "lucide-react";

interface NavbarProps {
  onOpenDemoModal: () => void;
  onOpenLoginModal: () => void;
}

export function Navbar({ onOpenDemoModal, onOpenLoginModal }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-midnight-dark/90 backdrop-blur-md border-b border-white/10 py-3 shadow-xl"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald to-midnight p-2 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6 text-gold" />
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tight text-white">
            Pathway <span className="text-emerald-light">AI</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#students" className="hover:text-white transition-colors">Students</a>
          <a href="#universities" className="hover:text-white transition-colors">Universities</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Dark / Light Mode Switch */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-full bg-white/10 border border-white/15 text-gray-200 hover:text-white hover:bg-white/20 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-emerald-light" />}
            </button>
          )}

          <button
            onClick={onOpenLoginModal}
            className="px-4 py-2 text-sm font-semibold text-gray-200 hover:text-white border border-white/15 rounded-full hover:bg-white/10 transition-all"
          >
            Login
          </button>

          <button
            onClick={onOpenDemoModal}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-emerald to-emerald-light rounded-full shadow-lg shadow-emerald/30 hover:scale-105 transition-all"
          >
            Request a Demo
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-white/10 border border-white/15 text-gray-200"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-emerald-light" />}
            </button>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-gray-200 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-midnight-dark border-b border-white/10 px-6 py-6 flex flex-col gap-4">
          <a href="#home" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white text-base">Home</a>
          <a href="#students" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white text-base">Students</a>
          <a href="#universities" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white text-base">Universities</a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white text-base">How It Works</a>
          <a href="#pricing" onClick={() => setMobileOpen(false)} className="text-gray-200 hover:text-white text-base">Pricing</a>
          <div className="pt-2 flex flex-col gap-3">
            <button onClick={() => { setMobileOpen(false); onOpenLoginModal(); }} className="w-full py-2.5 text-center border border-white/20 rounded-full text-white font-semibold">Login</button>
            <button onClick={() => { setMobileOpen(false); onOpenDemoModal(); }} className="w-full py-2.5 text-center bg-emerald rounded-full text-white font-semibold">Request Demo</button>
          </div>
        </div>
      )}
    </header>
  );
}

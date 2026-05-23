'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AMAN_PRODUCTS } from '@/app/data/tequilaData';

const variantColors: Record<string, string> = {
  black: '#C0392B',
  white: '#FAF5EF',
  gold: '#C9A84C',
  silver: '#C0C0C8',
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(192,57,43,0.2)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-display text-4xl text-white leading-none">AMAN</span>
            <span className="text-[9px] tracking-[0.5em] text-brand-silver font-sans uppercase">TEQUILA</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/collection#story" className="text-xs tracking-widest uppercase text-white/70 hover:text-white transition-colors font-sans">
              Our Story
            </Link>

            {/* Collection dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 text-xs tracking-widest uppercase text-white/70 hover:text-white transition-colors font-sans">
                Collection <ChevronDown size={12} />
              </button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-2 w-52 glass-panel py-2"
                  >
                    {AMAN_PRODUCTS.map((p) => (
                      <Link
                        key={p.id}
                        href={`/collection/${p.id}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: variantColors[p.colorTheme] }}
                        />
                        <span className="text-xs tracking-widest uppercase text-white/80 font-sans">{p.variant}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/experiences" className="text-xs tracking-widest uppercase text-white/70 hover:text-white transition-colors font-sans">
              Experiences
            </Link>
            <Link href="/cocktails" className="text-xs tracking-widest uppercase text-white/70 hover:text-white transition-colors font-sans">
              The Soft Life
            </Link>
          </div>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/collection" className="aman-btn text-xs py-3 px-6">
              ORDER NOW
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-black flex flex-col items-center justify-center gap-8"
          >
            {[
              { label: 'Our Story', href: '/collection#story' },
              { label: 'Collection', href: '/collection' },
              { label: 'Experiences', href: '/experiences' },
              { label: 'The Soft Life', href: '/cocktails' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-5xl text-white hover:text-brand-red transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/collection" onClick={() => setMobileOpen(false)} className="aman-btn mt-4">
              ORDER NOW
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

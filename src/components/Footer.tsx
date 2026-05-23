'use client';

import Link from 'next/link';

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t-2 border-brand-red">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo + tagline */}
          <div>
            <div className="font-display text-5xl text-white leading-none mb-1">AMAN</div>
            <div className="text-[9px] tracking-[0.5em] text-brand-silver font-sans uppercase mb-4">TEQUILA</div>
            <p className="text-white/40 text-xs font-sans leading-relaxed max-w-xs">
              More Than A Bottle — A Curated Lifestyle Experience.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-red transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-red transition-colors">
                <TikTokIcon />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-brand-red transition-colors">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <div className="text-xs tracking-widest uppercase text-brand-red font-sans mb-6">Navigate</div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Collection', href: '/collection' },
                { label: 'Experiences', href: '/experiences' },
                { label: 'The Soft Life', href: '/cocktails' },
                { label: 'Contact', href: 'mailto:agencyraindrops@gmail.com' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs tracking-widest uppercase text-white/40 hover:text-white transition-colors font-sans"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <div className="text-xs tracking-widest uppercase text-brand-red font-sans mb-2">Join The Movement</div>
            <p className="text-white/40 text-xs font-sans mb-4">Get exclusive access to AMAN events and drops.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-brand-charcoal border border-white/10 text-white text-xs px-4 py-3 outline-none placeholder:text-white/20 font-sans"
              />
              <button className="aman-btn text-xs px-4 py-3">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-[10px] tracking-wider font-sans">
            © 2025 AMAN TEQUILA. All rights reserved. | Drink Responsibly.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/20 text-[10px] tracking-wider hover:text-white/40 transition-colors font-sans">Privacy</Link>
            <Link href="#" className="text-white/20 text-[10px] tracking-wider hover:text-white/40 transition-colors font-sans">Terms</Link>
          </div>
          <p className="text-white/20 text-[10px] tracking-wider font-sans">
            Agency: <a href="mailto:agencyraindrops@gmail.com" className="hover:text-white/40 transition-colors">RainDrops</a> | +254 740 891 429
          </p>
        </div>
      </div>
    </footer>
  );
}

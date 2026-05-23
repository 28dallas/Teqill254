'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TequilaProduct } from '@/app/data/tequilaData';

const themeStyles: Record<string, { bg: string; glow: string }> = {
  black: {
    bg: 'linear-gradient(160deg, #1a0a0a 0%, #0d0d0d 100%)',
    glow: 'rgba(192,57,43,0.3)',
  },
  white: {
    bg: 'linear-gradient(160deg, #1a1a1a 0%, #111111 100%)',
    glow: 'rgba(250,245,239,0.1)',
  },
  gold: {
    bg: 'linear-gradient(160deg, #1a1200 0%, #0d0d0d 100%)',
    glow: 'rgba(201,168,76,0.3)',
  },
  silver: {
    bg: 'linear-gradient(160deg, #0a0a14 0%, #0d0d0d 100%)',
    glow: 'rgba(192,192,200,0.2)',
  },
};

export default function ProductCard({ product }: { product: TequilaProduct }) {
  const theme = themeStyles[product.colorTheme];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="relative flex flex-col overflow-hidden"
      style={{
        background: theme.bg,
        border: `1px solid ${product.accentHex}40`,
      }}
    >
      {/* Hover glow effect */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 60px ${theme.glow}` }}
      />

      {/* Bottle image area */}
      <div className="relative aspect-[2/3] overflow-hidden flex items-center justify-center p-8"
        style={{ background: `radial-gradient(circle at 50% 60%, ${theme.glow} 0%, transparent 70%)` }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover opacity-60 mix-blend-luminosity"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Variant badge */}
        <div
          className="absolute top-4 right-4 text-[9px] tracking-widest uppercase px-2 py-1 font-sans font-medium"
          style={{ background: product.accentHex, color: '#fff' }}
        >
          {product.variant}
        </div>
      </div>

      {/* Card body */}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div>
          <div className="font-display text-3xl text-white leading-none">{product.variant.toUpperCase()}</div>
          <div
            className="font-serif-brand italic text-sm mt-1"
            style={{ color: product.accentHex }}
          >
            {product.name}
          </div>
          <p className="text-white/50 text-xs font-sans mt-2 leading-relaxed">{product.tagline}</p>
        </div>

        {/* Specs chips */}
        <div className="flex flex-wrap gap-2 mt-1">
          {[product.specs.abv, product.specs.volume, product.specs.agave].map((spec) => (
            <span
              key={spec}
              className="text-[9px] tracking-widest uppercase px-2 py-1 font-sans"
              style={{ border: `1px solid ${product.accentHex}40`, color: 'rgba(255,255,255,0.5)' }}
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Explore link */}
        <Link
          href={`/collection/${product.id}`}
          className="flex items-center gap-2 mt-auto pt-4 text-xs tracking-widest uppercase font-sans transition-colors group"
          style={{ color: product.accentHex, borderTop: `1px solid ${product.accentHex}20` }}
        >
          EXPLORE
          <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}

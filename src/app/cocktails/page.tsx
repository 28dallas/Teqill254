'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AMAN_COCKTAILS, CocktailRecipe } from '@/app/data/tequilaData';
import VirtualBartender from '@/components/VirtualBartender';

const vibes = ['All', 'Fresh', 'Bold', 'Smooth', 'Wild'] as const;

const vibeColors: Record<string, string> = {
  Fresh: '#2ecc71',
  Bold: '#C0392B',
  Smooth: '#C9A84C',
  Wild: '#9b59b6',
};

function CocktailCard({ cocktail }: { cocktail: CocktailRecipe }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const accent = vibeColors[cocktail.vibe];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="p-6 flex flex-col gap-4"
      style={{
        background: 'rgba(17,17,17,0.8)',
        border: `1px solid ${accent}30`,
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="font-display text-2xl text-white leading-none">{cocktail.name}</div>
          <div className="text-white/40 text-xs font-sans mt-1">{cocktail.glassware}</div>
        </div>
        <div
          className="text-[9px] tracking-widest uppercase px-2 py-1 font-sans flex-shrink-0"
          style={{ background: `${accent}20`, color: accent }}
        >
          {cocktail.vibe}
        </div>
      </div>

      <div className="flex gap-2">
        <span
          className="text-[9px] tracking-widest uppercase px-2 py-0.5 font-sans"
          style={{ border: `1px solid ${accent}30`, color: 'rgba(255,255,255,0.4)' }}
        >
          {cocktail.difficulty}
        </span>
        <span className="text-[9px] tracking-widest uppercase px-2 py-0.5 font-sans border border-white/10 text-white/30">
          {cocktail.prepTime}
        </span>
      </div>

      <div className="border-t border-white/5 pt-4">
        <div className="text-[9px] tracking-widest uppercase font-sans mb-2" style={{ color: accent }}>
          Ingredients
        </div>
        <ul className="flex flex-col gap-1">
          {cocktail.ingredients.map((ing) => (
            <li key={ing} className="text-xs text-white/50 font-sans flex items-center gap-2">
              <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: accent }} />
              {ing}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function CocktailsPage() {
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All'
    ? AMAN_COCKTAILS
    : AMAN_COCKTAILS.filter((c) => c.vibe === filter);

  return (
    <div className="bg-brand-black min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-16 md:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">
            The Soft Life
          </div>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] text-white leading-none">
            AMAN MIXOLOGY
          </h1>
          <div className="font-serif-brand italic text-brand-gold text-xl mt-3">
            Craft Your Moment
          </div>
        </motion.div>

        {/* Vibe filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {vibes.map((v) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className="text-xs tracking-widest uppercase font-sans px-5 py-2.5 transition-colors"
              style={{
                background: filter === v ? (vibeColors[v] || '#C0392B') : 'transparent',
                border: `1px solid ${filter === v ? (vibeColors[v] || '#C0392B') : 'rgba(255,255,255,0.15)'}`,
                color: filter === v ? '#fff' : 'rgba(255,255,255,0.5)',
              }}
            >
              {v}
            </button>
          ))}
        </div>

        {/* Cocktail cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {filtered.map((cocktail) => (
            <CocktailCard key={cocktail.id} cocktail={cocktail} />
          ))}
        </div>

        {/* Virtual Bartender */}
        <VirtualBartender />
      </div>
    </div>
  );
}

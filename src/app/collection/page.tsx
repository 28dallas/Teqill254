'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AMAN_PRODUCTS } from '@/app/data/tequilaData';
import ProductCard from '@/components/ProductCard';

const variants = ['All', 'Blanco', 'Reposado', 'Añejo', 'Cristalino'] as const;

export default function CollectionPage() {
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All'
    ? AMAN_PRODUCTS
    : AMAN_PRODUCTS.filter((p) => p.variant === filter);

  return (
    <div className="bg-brand-black min-h-screen pt-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">
            100% Puro De Agave
          </div>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] text-white leading-none">
            THE COLLECTION
          </h1>
          <div className="font-serif-brand italic text-brand-gold text-xl mt-3">
            Four expressions. One vision.
          </div>
        </motion.div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-3 mt-10">
          {variants.map((v) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className="text-xs tracking-widest uppercase font-sans px-5 py-2.5 transition-colors"
              style={{
                background: filter === v ? '#C0392B' : 'transparent',
                border: `1px solid ${filter === v ? '#C0392B' : 'rgba(255,255,255,0.15)'}`,
                color: filter === v ? '#fff' : 'rgba(255,255,255,0.5)',
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pb-24">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* How to drink callout */}
      <div
        id="story"
        className="mx-8 md:mx-16 mb-24 p-10 md:p-16"
        style={{ background: 'rgba(17,17,17,0.8)', border: '1px solid rgba(192,57,43,0.2)' }}
      >
        <div className="max-w-3xl">
          <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">The AMAN Way</div>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">HOW TO DRINK AMAN</h2>
          <p className="text-white/50 text-sm font-sans leading-relaxed mb-8">
            AMAN is not a shot. It is a sip. Served neat, on a single large ice cube, or as the foundation of a
            carefully crafted cocktail — AMAN demands to be savoured. This is tequila elevated to a lifestyle.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              { method: 'NEAT', desc: 'Room temperature, tulip glass. Let the agave speak.' },
              { method: 'ON THE ROCKS', desc: 'Single large cube. Slow dilution reveals complexity.' },
              { method: 'COCKTAIL', desc: 'The foundation of elevated mixology. See our recipes.' },
            ].map((item) => (
              <div key={item.method} className="border-l-2 border-brand-red pl-4">
                <div className="font-display text-xl text-white mb-1">{item.method}</div>
                <p className="text-white/40 text-xs font-sans leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/cocktails" className="aman-btn">EXPLORE COCKTAILS</Link>
        </div>
      </div>
    </div>
  );
}

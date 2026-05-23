'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { AMAN_PRODUCTS, AMAN_COCKTAILS } from '@/app/data/tequilaData';

const themeGlow: Record<string, string> = {
  black: 'rgba(192,57,43,0.3)',
  white: 'rgba(250,245,239,0.15)',
  gold: 'rgba(201,168,76,0.3)',
  silver: 'rgba(192,192,200,0.25)',
};

type Tab = 'tasting' | 'story' | 'specs';

export default function ProductDetailPage() {
  const { product: productId } = useParams<{ product: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('tasting');

  const product = AMAN_PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="text-center">
          <div className="font-display text-4xl text-white mb-4">NOT FOUND</div>
          <Link href="/collection" className="aman-btn">BACK TO COLLECTION</Link>
        </div>
      </div>
    );
  }

  const pairedCocktail = AMAN_COCKTAILS.find((c) => c.id === product.pairingCocktail);
  const glow = themeGlow[product.colorTheme];

  return (
    <div className="bg-brand-black min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-8 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left: bottle */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <div
              className="relative aspect-[2/3] flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 50% 60%, ${glow} 0%, rgba(17,17,17,0.9) 70%)`,
                border: `1px solid ${product.accentHex}30`,
              }}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover opacity-70 mix-blend-luminosity"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              {/* Variant badge */}
              <div
                className="absolute top-4 left-4 text-[9px] tracking-widest uppercase px-3 py-1.5 font-sans font-medium z-10"
                style={{ background: product.accentHex }}
              >
                {product.variant}
              </div>
            </div>
          </motion.div>

          {/* Right: details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-7"
          >
            <Link
              href="/collection"
              className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-white/30 hover:text-white transition-colors font-sans mb-8"
            >
              <ArrowLeft size={12} /> Back to Collection
            </Link>

            <div className="font-display text-[clamp(3rem,7vw,5rem)] text-white leading-none">
              {product.variant.toUpperCase()}
            </div>
            <div
              className="font-serif-brand italic text-2xl mt-2"
              style={{ color: product.accentHex }}
            >
              {product.name}
            </div>
            <p className="text-white/50 text-sm font-sans mt-3 leading-relaxed max-w-lg">
              {product.tagline}
            </p>

            {/* Specs chips */}
            <div className="flex flex-wrap gap-2 mt-6">
              {Object.entries(product.specs).map(([key, val]) => (
                <div
                  key={key}
                  className="flex flex-col px-4 py-2"
                  style={{ border: `1px solid ${product.accentHex}30` }}
                >
                  <span className="text-[8px] tracking-widest uppercase text-white/30 font-sans">{key}</span>
                  <span className="text-xs text-white font-sans mt-0.5">{val}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-0 mt-10 border-b border-white/10">
              {([
                { id: 'tasting', label: 'Tasting Notes' },
                { id: 'story', label: 'The Story' },
                { id: 'specs', label: 'Specs' },
              ] as { id: Tab; label: string }[]).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="text-xs tracking-widest uppercase font-sans px-5 py-3 transition-colors border-b-2 -mb-px"
                  style={{
                    color: activeTab === tab.id ? '#fff' : 'rgba(255,255,255,0.3)',
                    borderBottomColor: activeTab === tab.id ? product.accentHex : 'transparent',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[140px]">
              {activeTab === 'tasting' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-4"
                >
                  {Object.entries(product.tastingNotes).map(([key, val]) => (
                    <div key={key}>
                      <div
                        className="text-[9px] tracking-widest uppercase font-sans mb-1"
                        style={{ color: product.accentHex }}
                      >
                        {key}
                      </div>
                      <p className="text-white/60 text-sm font-sans leading-relaxed">{val}</p>
                    </div>
                  ))}
                </motion.div>
              )}
              {activeTab === 'story' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-white/60 text-sm font-sans leading-relaxed"
                >
                  {product.storyLine}
                </motion.p>
              )}
              {activeTab === 'specs' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-2 gap-4"
                >
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="border-l-2 pl-3" style={{ borderColor: product.accentHex }}>
                      <div className="text-[9px] tracking-widest uppercase text-white/30 font-sans">{key}</div>
                      <div className="text-white text-sm font-sans mt-0.5">{val}</div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Paired cocktail */}
            {pairedCocktail && (
              <div
                className="mt-10 p-6 flex items-center justify-between gap-4"
                style={{ background: 'rgba(17,17,17,0.8)', border: `1px solid ${product.accentHex}20` }}
              >
                <div>
                  <div className="text-[9px] tracking-widest uppercase text-white/30 font-sans mb-1">
                    Paired Cocktail
                  </div>
                  <div className="font-display text-xl text-white">{pairedCocktail.name}</div>
                  <div className="text-xs text-white/40 font-sans mt-1">
                    {pairedCocktail.vibe} · {pairedCocktail.difficulty} · {pairedCocktail.prepTime}
                  </div>
                </div>
                <Link href="/cocktails" className="aman-btn text-xs py-3 px-5 flex-shrink-0">
                  START MIXING
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

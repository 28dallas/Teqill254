'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { AMAN_COCKTAILS, CocktailRecipe } from '@/app/data/tequilaData';

const vibeColors: Record<string, string> = {
  Fresh: '#2ecc71',
  Bold: '#C0392B',
  Smooth: '#C9A84C',
  Wild: '#9b59b6',
};

const difficultyColors: Record<string, string> = {
  Easy: '#2ecc71',
  Medium: '#C9A84C',
  Expert: '#C0392B',
};

export default function VirtualBartender() {
  const [activeId, setActiveId] = useState(AMAN_COCKTAILS[0].id);
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const active = AMAN_COCKTAILS.find((c) => c.id === activeId) as CocktailRecipe;
  const activeIndex = AMAN_COCKTAILS.findIndex((c) => c.id === activeId);

  const reset = () => {
    setStep(0);
    setChecked(new Set());
  };

  const selectCocktail = (id: string) => {
    setActiveId(id);
    setStep(0);
    setChecked(new Set());
  };

  const toggleCheck = (i: number) => {
    const next = new Set(checked);
    next.has(i) ? next.delete(i) : next.add(i);
    setChecked(next);
  };

  return (
    <div className="bg-brand-dark border border-white/10">
      {/* Header */}
      <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between">
        <div>
          <div className="font-display text-3xl text-white">AMAN MIXOLOGY</div>
          <div className="text-xs tracking-widest uppercase text-white/40 font-sans mt-1">Craft Your Moment</div>
        </div>
        <button onClick={reset} className="text-white/40 hover:text-brand-red transition-colors">
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5">
        {/* Left: cocktail selector */}
        <div className="md:col-span-2 border-r border-white/10">
          {AMAN_COCKTAILS.map((c) => (
            <button
              key={c.id}
              onClick={() => selectCocktail(c.id)}
              className="w-full text-left px-6 py-5 border-b border-white/5 transition-colors hover:bg-white/5"
              style={{ background: c.id === activeId ? 'rgba(192,57,43,0.1)' : undefined }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="font-display text-lg text-white leading-tight">{c.name}</div>
                {c.id === activeId && (
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-2 flex-shrink-0" />
                )}
              </div>
              <div className="flex gap-2 mt-2">
                <span
                  className="text-[9px] tracking-widest uppercase px-2 py-0.5 font-sans"
                  style={{ background: `${vibeColors[c.vibe]}20`, color: vibeColors[c.vibe] }}
                >
                  {c.vibe}
                </span>
                <span
                  className="text-[9px] tracking-widest uppercase px-2 py-0.5 font-sans"
                  style={{ background: `${difficultyColors[c.difficulty]}20`, color: difficultyColors[c.difficulty] }}
                >
                  {c.difficulty}
                </span>
                <span className="text-[9px] tracking-widest uppercase px-2 py-0.5 font-sans text-white/30 border border-white/10">
                  {c.prepTime}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: active recipe */}
        <div className="md:col-span-3 p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="font-display text-2xl text-white">{active.name}</div>
                  <div className="text-xs text-white/40 font-sans mt-1">{active.glassware} · {active.garnish}</div>
                </div>
                <div className="text-xs tracking-widest uppercase text-white/30 font-sans">
                  {activeIndex + 1} / {AMAN_COCKTAILS.length}
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <div className="text-[9px] tracking-widest uppercase text-brand-red font-sans mb-3">Ingredients</div>
                <div className="flex flex-col gap-2">
                  {active.ingredients.map((ing, i) => (
                    <button
                      key={i}
                      onClick={() => toggleCheck(i)}
                      className="flex items-center gap-3 text-left group"
                    >
                      <div
                        className="w-4 h-4 flex-shrink-0 flex items-center justify-center transition-colors"
                        style={{
                          border: `1px solid ${checked.has(i) ? '#C9A84C' : 'rgba(255,255,255,0.2)'}`,
                          background: checked.has(i) ? '#C9A84C20' : 'transparent',
                        }}
                      >
                        {checked.has(i) && <Check size={10} color="#C9A84C" />}
                      </div>
                      <span
                        className="text-xs font-sans transition-colors"
                        style={{ color: checked.has(i) ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.7)' }}
                      >
                        {ing}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step navigation */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-[9px] tracking-widest uppercase text-brand-red font-sans">
                    Step {step + 1} of {active.instructions.length}
                  </div>
                  {/* Progress bar */}
                  <div className="flex gap-1">
                    {active.instructions.map((_, i) => (
                      <div
                        key={i}
                        className="h-0.5 w-6 transition-colors"
                        style={{ background: i <= step ? '#C0392B' : 'rgba(255,255,255,0.1)' }}
                      />
                    ))}
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-white/70 font-sans leading-relaxed min-h-[60px]"
                  >
                    {active.instructions[step]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Prev / Next */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="flex items-center gap-2 text-xs tracking-widest uppercase font-sans px-4 py-2 border border-white/10 text-white/40 hover:border-brand-red hover:text-white transition-colors disabled:opacity-20"
                >
                  <ChevronLeft size={12} /> Prev
                </button>
                <button
                  onClick={() => setStep((s) => Math.min(active.instructions.length - 1, s + 1))}
                  disabled={step === active.instructions.length - 1}
                  className="flex items-center gap-2 text-xs tracking-widest uppercase font-sans px-4 py-2 bg-brand-red text-white hover:bg-brand-orange transition-colors disabled:opacity-20"
                >
                  Next <ChevronRight size={12} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

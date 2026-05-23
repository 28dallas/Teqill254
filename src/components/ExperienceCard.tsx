'use client';

import { motion } from 'framer-motion';
import { Experience } from '@/app/data/tequilaData';

export default function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className="relative flex gap-6 p-8 border border-white/5 hover:border-brand-red/40 transition-colors group"
      style={{ background: 'rgba(17,17,17,0.6)' }}
    >
      {/* Left red accent bar */}
      <div className="w-0.5 bg-brand-red flex-shrink-0 self-stretch group-hover:bg-brand-orange transition-colors" />

      <div>
        <div className="font-display text-3xl md:text-4xl text-white leading-none mb-1">
          {experience.title}
        </div>
        <div className="text-[9px] tracking-[0.4em] uppercase text-brand-red font-sans mb-3">
          {experience.subtitle}
        </div>
        <p className="text-white/50 text-sm font-sans leading-relaxed max-w-xl">
          {experience.description}
        </p>
        <div
          className="inline-block mt-4 text-[9px] tracking-widest uppercase px-3 py-1 font-sans"
          style={{ border: '1px solid rgba(192,57,43,0.3)', color: 'rgba(192,57,43,0.7)' }}
        >
          {experience.vibe}
        </div>
      </div>
    </motion.div>
  );
}

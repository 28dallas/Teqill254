'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { AMAN_EXPERIENCES } from '@/app/data/tequilaData';
import ExperienceCard from '@/components/ExperienceCard';

const experienceImages = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80',
  'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80',
  'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
];

export default function ExperiencesPage() {
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <div className="bg-brand-black min-h-screen pt-24">
      {/* Hero */}
      <div className="relative py-24 md:py-36 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none select-none flex items-center justify-center overflow-hidden"
        >
          <span className="font-display text-[clamp(6rem,22vw,20rem)] text-white/[0.03] leading-none">
            EXPERIENCES
          </span>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">
              The AMAN Universe
            </div>
            <h1 className="font-display text-[clamp(4rem,12vw,10rem)] text-white leading-none">
              EXPERIENCES
            </h1>
            <p className="text-white/40 text-sm font-sans font-light mt-6 max-w-lg leading-relaxed">
              AMAN is more than a tequila — it is an ecosystem of curated moments, exclusive gatherings,
              and elevated social experiences across Nairobi&apos;s most coveted venues.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Experiences — alternating layout */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pb-24">
        {AMAN_EXPERIENCES.map((exp, i) => {
          const isEven = i % 2 === 0;
          return (
            <ExperienceRow
              key={exp.id}
              experience={exp}
              image={experienceImages[i]}
              imageLeft={!isEven}
              index={i}
            />
          );
        })}
      </div>

      {/* CTA */}
      <div
        className="mx-8 md:mx-16 mb-24 py-16 px-10 md:px-16 text-center"
        style={{ background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.2)' }}
      >
        <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">
          Exclusive Access
        </div>
        <h2 className="font-display text-4xl md:text-6xl text-white mb-6">
          JOIN THE INNER CIRCLE
        </h2>
        <p className="text-white/40 text-sm font-sans max-w-md mx-auto mb-8 leading-relaxed">
          Be the first to know about AMAN events, private gatherings, and exclusive drops.
          The inner circle is by invitation — start here.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 bg-brand-charcoal border border-white/10 text-white text-xs px-4 py-3 outline-none placeholder:text-white/20 font-sans"
          />
          <button className="aman-btn text-xs px-6 py-3">JOIN</button>
        </div>
      </div>
    </div>
  );
}

function ExperienceRow({
  experience,
  image,
  imageLeft,
  index,
}: {
  experience: (typeof AMAN_EXPERIENCES)[0];
  image: string;
  imageLeft: boolean;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 }}
      className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16 ${imageLeft ? 'md:[&>*:first-child]:order-2' : ''}`}
    >
      {/* Text */}
      <div className={imageLeft ? 'md:order-2' : ''}>
        <ExperienceCard experience={experience} />
      </div>

      {/* Image */}
      <div className={`relative h-64 md:h-80 overflow-hidden ${imageLeft ? 'md:order-1' : ''}`}>
        <Image
          src={image}
          alt={experience.title}
          fill
          className="object-cover"
          style={{ filter: 'brightness(0.6) contrast(1.1)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: imageLeft
              ? 'linear-gradient(to left, rgba(8,8,8,0.4) 0%, transparent 60%)'
              : 'linear-gradient(to right, rgba(8,8,8,0.4) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute bottom-4 right-4 text-[9px] tracking-widest uppercase px-3 py-1 font-sans"
          style={{ background: 'rgba(192,57,43,0.8)', color: '#fff' }}
        >
          {experience.vibe}
        </div>
      </div>
    </motion.div>
  );
}

'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AMAN_PRODUCTS, AMAN_EXPERIENCES } from '@/app/data/tequilaData';
import ProductCard from '@/components/ProductCard';

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const prev = () => setCarouselIndex((i) => (i === 0 ? AMAN_PRODUCTS.length - 1 : i - 1));
  const next = () => setCarouselIndex((i) => (i === AMAN_PRODUCTS.length - 1 ? 0 : i + 1));

  return (
    <div className="bg-brand-black">
      {/* ── Section 1: Campaign Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1600&q=80"
            alt="Nightlife"
            fill
            className="object-cover"
            style={{ opacity: 0.2, mixBlendMode: 'screen' }}
            priority
          />
        </div>
        {/* Red radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle 400px at 60% 50%, rgba(192,57,43,0.2) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 pt-24">
          {/* Left copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-4">The Big Idea</div>
              <h1 className="font-display leading-none">
                <div className="text-[clamp(5rem,14vw,10rem)] text-white">SMOOTH</div>
                <div className="text-[clamp(5rem,14vw,10rem)] text-brand-red">LIKE A</div>
                <div className="text-[clamp(5rem,14vw,10rem)] text-white">CRIMINAL</div>
              </h1>
              <p className="text-white/40 text-sm font-sans font-light mt-6 max-w-md leading-relaxed">
                A Tequila Brand Built Around Culture | Nightlife | Aesthetics + Elevated Social Experiences
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/collection" className="aman-btn">EXPLORE COLLECTION</Link>
                <Link href="/collection#story" className="outline-btn">OUR STORY</Link>
              </div>
            </motion.div>
          </div>

          {/* Right: floating bottle */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="animate-float-bottle relative"
            >
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 rounded-full blur-2xl"
                style={{ background: 'rgba(192,57,43,0.5)' }}
              />
              <Image
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400&q=80"
                alt="AMAN Blanco"
                width={280}
                height={420}
                className="object-contain relative z-10"
                style={{ filter: 'drop-shadow(0 0 40px rgba(192,57,43,0.4))' }}
              />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-brand-red" />
          <span className="text-[9px] tracking-[0.4em] uppercase text-brand-red font-sans">Scroll</span>
        </div>
      </section>

      {/* ── Section 2: The Opportunity ── */}
      <section className="py-24 md:py-36 bg-brand-charcoal">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <FadeIn>
            <div className="text-[10px] tracking-[0.5em] uppercase text-brand-red font-sans mb-12">The Opportunity</div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left panels */}
            <div className="flex flex-col gap-4">
              <FadeIn delay={0.1}>
                <div className="p-8" style={{ background: 'rgba(0,60,60,0.3)', border: '1px solid rgba(0,180,180,0.1)' }}>
                  <div className="text-xs tracking-widest uppercase text-white/50 font-sans mb-4">
                    Tequila Culture In Kenya Is Associated With:
                  </div>
                  <div className="flex flex-col gap-2">
                    {['Club Nights', 'Shots Culture', 'Party Consumption'].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-1 h-1 bg-white/30 rounded-full" />
                        <span className="text-white/60 text-sm font-sans">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="p-8" style={{ background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.2)' }}>
                  <div className="text-xs tracking-widest uppercase text-brand-red font-sans mb-4">
                    Globally, Premium Tequila Has Evolved Into:
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      'Luxury Lifestyle',
                      'Curated Experiences',
                      'Fashion & Nightlife Culture',
                      'Social Status Environments',
                      'Sophisticated Celebration',
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-1 h-1 bg-brand-red rounded-full" />
                        <span className="text-white/70 text-sm font-sans">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right image */}
            <FadeIn delay={0.3} className="relative h-[400px] md:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80"
                alt="Luxury cocktail"
                fill
                className="object-cover"
                style={{ filter: 'brightness(0.7) contrast(1.1)' }}
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(26,26,26,0.6) 0%, transparent 60%)' }} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Section 3: Brand Pillars ── */}
      <section
        className="py-24 md:py-36 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0800 0%, #2d0f00 40%, #1a0a00 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <FadeIn>
                <div className="text-[10px] tracking-[0.5em] uppercase text-brand-orange font-sans mb-4">The Goal</div>
                <h2 className="font-display text-[clamp(3rem,8vw,6rem)] text-white leading-none mb-8">
                  A MODERN<br />LUXURY<br />TEQUILA
                </h2>
              </FadeIn>

              <div className="flex flex-col gap-6">
                {[
                  { title: 'CULTURE', desc: 'Tasteful | Aspirational' },
                  { title: 'COMMUNITY', desc: 'Build A Network Of Tastemakers' },
                  { title: 'LUXURY', desc: 'Stylish | Premium | Modern' },
                ].map((pillar, i) => (
                  <FadeIn key={pillar.title} delay={0.1 * (i + 1)}>
                    <div className="flex items-start gap-4">
                      <div className="w-0.5 h-12 bg-brand-orange flex-shrink-0 mt-1" />
                      <div>
                        <div className="font-display text-2xl text-white">{pillar.title}</div>
                        <div className="text-white/50 text-xs font-sans tracking-widest mt-1">{pillar.desc}</div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={0.4}>
                <p className="font-serif-brand italic text-brand-gold-light text-lg mt-10">
                  &ldquo;More Than A Bottle — A Curated Lifestyle Experience.&rdquo;
                </p>
              </FadeIn>
            </div>

            {/* Reposado bottle */}
            <FadeIn delay={0.2} className="flex justify-center">
              <div className="relative">
                <div
                  className="absolute inset-0 blur-3xl"
                  style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%)' }}
                />
                <Image
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80"
                  alt="AMAN Reposado"
                  width={260}
                  height={390}
                  className="object-contain relative z-10"
                  style={{
                    filter: 'drop-shadow(0 0 30px rgba(201,168,76,0.3)) brightness(1.1)',
                    transform: 'rotate(3deg)',
                  }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Section 4: Product Carousel ── */}
      <section className="py-24 md:py-36 bg-brand-black">
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <FadeIn className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-[clamp(3rem,7vw,5rem)] text-white leading-none">
                OUR COLLECTION
              </h2>
              <div className="w-16 h-0.5 bg-brand-red mt-3" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 flex items-center justify-center border border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 flex items-center justify-center border border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </FadeIn>

          {/* Carousel */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${carouselIndex * (100 / AMAN_PRODUCTS.length)}%` }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              style={{ width: `${AMAN_PRODUCTS.length * 100}%` }}
            >
              {AMAN_PRODUCTS.map((product) => (
                <div key={product.id} style={{ width: `${100 / AMAN_PRODUCTS.length}%` }} className="px-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex gap-2 justify-center mt-8">
            {AMAN_PRODUCTS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCarouselIndex(i)}
                className="w-6 h-0.5 transition-colors"
                style={{ background: i === carouselIndex ? '#C0392B' : 'rgba(255,255,255,0.2)' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 5: AMAN Experiences ── */}
      <section className="relative overflow-hidden min-h-screen flex">
        {/* Background text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
          style={{ zIndex: 0 }}
        >
          <span
            className="font-display text-[clamp(6rem,20vw,18rem)] text-white/[0.03] leading-none select-none"
          >
            EXPERIENCES
          </span>
        </div>

        {/* Left: image */}
        <div className="relative w-1/2 hidden md:block">
          <Image
            src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80"
            alt="Nightlife"
            fill
            className="object-cover"
            style={{ filter: 'brightness(0.5)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, transparent 60%, rgba(192,57,43,0.3) 100%)' }} />
        </div>

        {/* Right: red panel */}
        <div
          className="relative z-10 w-full md:w-1/2 py-24 md:py-36 px-8 md:px-12 flex flex-col justify-center"
          style={{ background: '#C0392B' }}
        >
          <FadeIn>
            <div className="text-[10px] tracking-[0.5em] uppercase text-white/60 font-sans mb-6">
              The AMAN Universe
            </div>
            <h2 className="font-display text-[clamp(3rem,6vw,5rem)] text-white leading-none mb-10">
              EXPERIENCES
            </h2>
          </FadeIn>

          <div className="flex flex-col gap-6">
            {AMAN_EXPERIENCES.map((exp, i) => (
              <FadeIn key={exp.id} delay={0.08 * i}>
                <div className="border-b border-white/20 pb-6">
                  <div className="font-display text-xl text-white leading-none">{exp.title}</div>
                  <div className="text-white/60 text-xs font-sans tracking-widest mt-1">{exp.subtitle}</div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.5}>
            <Link href="/experiences" className="outline-btn mt-10 inline-block" style={{ borderColor: 'white', color: 'white' }}>
              EXPLORE ALL EXPERIENCES
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ── Section 6: The Soft Life ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
            alt="Soft Life"
            fill
            className="object-cover"
            style={{ filter: 'brightness(0.4)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.5) 50%, transparent 100%)' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-24 md:py-36">
          <div>
            <FadeIn>
              <div className="font-cursive-brand text-brand-gold text-xl mb-2">Campaign Direction</div>
              <h2 className="font-display text-[clamp(3rem,8vw,6rem)] text-white leading-none mb-8">
                THE SOFT LIFE<br />TEQUILA
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-xs tracking-widest uppercase text-white/50 font-sans mb-4">
                AMAN Becomes Synonymous With:
              </div>
              <div className="flex flex-col gap-3">
                {[
                  'Luxury Social Living',
                  'Beautiful Nightlife Environments',
                  'Sunset Experiences',
                  'Curated Celebrations',
                  'Modern Aspirational Culture',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-4 h-px bg-brand-gold" />
                    <span className="text-white/70 text-sm font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.4}>
              <Link href="/cocktails" className="aman-btn mt-10 inline-block">
                LIVE THE SOFT LIFE
              </Link>
            </FadeIn>
          </div>

          {/* 3 Cristalino bottles */}
          <FadeIn delay={0.3} className="hidden md:flex items-end justify-center gap-4">
            {[
              { rotate: '-8deg', scale: 0.85, opacity: 0.6, y: '20px' },
              { rotate: '0deg', scale: 1, opacity: 1, y: '0px' },
              { rotate: '8deg', scale: 0.85, opacity: 0.6, y: '20px' },
            ].map((style, i) => (
              <div
                key={i}
                style={{
                  transform: `rotate(${style.rotate}) scale(${style.scale}) translateY(${style.y})`,
                  opacity: style.opacity,
                  filter: 'drop-shadow(0 0 20px rgba(192,192,200,0.3))',
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&q=80"
                  alt="AMAN Cristalino"
                  width={120}
                  height={180}
                  className="object-contain"
                />
              </div>
            ))}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

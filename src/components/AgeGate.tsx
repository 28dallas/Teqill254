'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const verified = localStorage.getItem('aman_age_verified');
    if (!verified) setVisible(true);
  }, []);

  const confirm = () => {
    localStorage.setItem('aman_age_verified', 'true');
    setVisible(false);
  };

  const deny = () => {
    window.location.href = 'https://www.responsibility.org/';
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#080808' }}
        >
          {/* Red radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle 300px at 50% 50%, rgba(192,57,43,0.25) 0%, transparent 70%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-md"
          >
            {/* Wordmark */}
            <div className="mb-2">
              <div className="font-display text-7xl md:text-8xl text-white tracking-tight leading-none">
                AMAN
              </div>
              <div className="text-xs tracking-[0.5em] text-brand-silver uppercase font-sans mt-1">
                TEQUILA
              </div>
            </div>

            {/* Campaign line */}
            <div className="font-display text-xl text-brand-red tracking-widest mt-4 mb-10">
              SMOOTH LIKE A CRIMINAL
            </div>

            {/* Divider */}
            <div className="w-16 h-px bg-brand-red mb-10" />

            <p className="text-brand-silver text-sm tracking-widest uppercase mb-8 font-sans">
              Please confirm your age to enter
            </p>

            <div className="flex flex-col gap-4 w-full">
              <button onClick={confirm} className="aman-btn text-center w-full py-4 text-sm">
                I AM 18+
              </button>
              <button
                onClick={deny}
                className="text-brand-silver text-xs tracking-widest uppercase hover:text-white transition-colors font-sans"
              >
                I AM UNDER 18
              </button>
            </div>

            <p className="text-[10px] text-white/20 mt-12 tracking-wider font-sans">
              DRINK RESPONSIBLY. AMAN TEQUILA © 2025. MUST BE OF LEGAL DRINKING AGE.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

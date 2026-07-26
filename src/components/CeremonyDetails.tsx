import React from 'react';
import { motion } from 'motion/react';
import { Clock, Calendar, MapPin } from 'lucide-react';

interface CeremonyDetailsProps {
  event?: string | null;
}

export const CeremonyDetails: React.FC<CeremonyDetailsProps> = ({ event = 'both' }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative py-20">
      {/* Premium ambient backdrop */}
      <div className="absolute top-0 right-0 w-[80%] h-[80%] bg-gradient-radial from-brand-lavender/10 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-brand-plum/60" />
            <span className="text-brand-plum uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[11px] sm:text-xs font-bold drop-shadow-sm">
              The Celebrations
            </span>
            <div className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-brand-plum/60 to-transparent" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-stone-800 leading-[1.1] drop-shadow-sm">
            Our Special <span className="italic font-light text-brand-plum">Events</span>
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 relative z-10 max-w-6xl mx-auto">
        {/* Church Ceremony - Green & White Theme */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative group rounded-3xl overflow-hidden shadow-xl"
        >
          {/* Green Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a3327] to-[#12241b] opacity-95" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-10 mix-blend-overlay" />
          
          <div className="relative p-10 sm:p-12 h-full flex flex-col items-center text-center border border-[#2b4c3c] rounded-3xl m-2">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6 backdrop-blur-md border border-white/20 shadow-lg">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-display text-white mb-2 tracking-wide drop-shadow-md">Church Ceremony</h3>
            <p className="text-green-100/80 uppercase tracking-widest text-xs font-semibold mb-8">Theme: Green & White</p>
            
            <div className="space-y-6 text-white/90 font-serif text-lg w-full">
              <div className="flex flex-col items-center gap-2 pb-6 border-b border-white/10">
                <Clock className="w-5 h-5 text-green-200" />
                <span>Saturday, September 12, 2026<br/>At 03:30 PM</span>
              </div>
              
              <div className="flex flex-col items-center gap-2 pt-2">
                <MapPin className="w-5 h-5 text-green-200" />
                <span className="leading-relaxed max-w-[280px]">Chiesa di San Giuseppe dei Vecchi e Immacolata di Lourdes, Napoli</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reception - Maroon Theme */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="relative group rounded-3xl overflow-hidden shadow-xl"
        >
          {/* Maroon Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#5b1b26] to-[#3a0f17] opacity-95" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-10 mix-blend-overlay" />
          
          <div className="relative p-10 sm:p-12 h-full flex flex-col items-center text-center border border-[#7d2936] rounded-3xl m-2">
            <div className="w-16 h-16 bg-[#d4af37]/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-md border border-[#d4af37]/40 shadow-lg">
              <Calendar className="w-8 h-8 text-[#d4af37]" />
            </div>
            
            <h3 className="text-3xl sm:text-4xl font-display text-white mb-2 tracking-wide drop-shadow-md">Evening Reception</h3>
            <p className="text-[#d4af37]/90 uppercase tracking-widest text-xs font-semibold mb-8">Theme: Maroon (Merun)</p>
            
            <div className="space-y-6 text-white/90 font-serif text-lg w-full">
              <div className="flex flex-col items-center gap-2 pb-6 border-b border-[#d4af37]/20">
                <Clock className="w-5 h-5 text-[#d4af37]" />
                <span>Saturday, September 12, 2026<br/>07:30 PM to Midnight</span>
              </div>
              
              <div className="flex flex-col items-center gap-2 pt-2">
                <MapPin className="w-5 h-5 text-[#d4af37]" />
                <span className="leading-relaxed max-w-[280px]">Galleria Umberto 1<br/><span className="text-sm opacity-80">(Next to Club Galleria)</span></span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

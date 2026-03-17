'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/config';

export function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-12 md:p-20 overflow-hidden text-center"
          style={{ background: 'var(--accent)' }}
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />

          <p className="text-white/70 font-mono text-xs uppercase tracking-widest mb-4">Let's work together</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 relative">
            Have a project in mind?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10 relative">
            Whether you need financial consulting, data analysis, or AI advisory — I'm ready to help your business grow.
          </p>
          <div className="flex flex-wrap gap-4 justify-center relative">
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
              style={{ background: 'white', color: 'var(--accent)' }}>
              Get in Touch <ArrowRight size={16} />
            </Link>
            <a href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border border-white/40 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white/10">
              {siteConfig.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

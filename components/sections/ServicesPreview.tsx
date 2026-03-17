'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '@/lib/config';

export function ServicesPreview() {
  const preview = services.slice(0, 3);
  return (
    <section className="py-20" style={{ background: 'var(--surface-raised)', borderTop: '1px solid var(--surface-border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="section-label">What I Offer</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="section-title">Services</h2>
            <Link href="/services" className="btn-outline text-sm">All Services <ArrowRight size={14} /></Link>
          </div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {preview.map((service, i) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl group transition-all duration-300 hover:-translate-y-1"
              style={{ border: '1px solid var(--surface-border)', background: 'var(--surface)' }}>
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--ink)' }}>{service.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

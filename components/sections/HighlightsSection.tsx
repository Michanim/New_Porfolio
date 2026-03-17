'use client';
import { motion } from 'framer-motion';

const highlights = [
  { value: '5+', label: 'Years Experience', icon: '📅' },
  { value: '40+', label: 'Clients Served', icon: '🤝' },
  { value: '100+', label: 'Projects Delivered', icon: '🚀' },
  { value: '98%', label: 'Client Satisfaction', icon: '⭐' },
];

export function HighlightsSection() {
  return (
    <section className="py-16 relative" style={{ borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="font-display text-4xl font-bold mb-1" style={{ color: 'var(--accent)' }}>
                {item.value}
              </div>
              <div className="text-sm" style={{ color: 'var(--ink-muted)' }}>{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

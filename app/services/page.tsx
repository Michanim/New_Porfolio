import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services, siteConfig } from '@/lib/config';

export const metadata: Metadata = { title: 'Services', description: 'Professional services offered by ' + siteConfig.name };

export default function ServicesPage() {
  return (
    <div className="pt-28">
      <div className="section-container">
        <div className="mb-16">
          <p className="section-label">What I Do</p>
          <h1 className="section-title mb-4">Services</h1>
          <p className="section-subtitle">
            I offer a range of professional services tailored to help businesses grow, stay compliant, and leverage technology intelligently.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl flex flex-col group transition-all duration-300 hover:-translate-y-2"
              style={{
                background: 'var(--surface-raised)',
                border: '1px solid var(--surface-border)',
                boxShadow: '0 4px 24px -8px rgba(0,0,0,0.08)',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}
              >
                {service.icon}
              </div>
              <h2 className="font-display font-bold text-xl mb-3" style={{ color: 'var(--ink)' }}>
                {service.title}
              </h2>
              <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'var(--ink-muted)' }}>
                {service.description}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 group-hover:gap-3"
                style={{ color: 'var(--accent)' }}
              >
                {service.cta} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* Process section */}
        <div className="rounded-3xl p-10 md:p-16" style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
          <p className="section-label text-center">How I Work</p>
          <h2 className="section-title text-center mb-12">My Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understand your goals, challenges, and requirements through a detailed consultation.' },
              { step: '02', title: 'Strategy', desc: 'Craft a tailored plan with clear deliverables, timelines, and success metrics.' },
              { step: '03', title: 'Execution', desc: 'Deliver high-quality work with regular check-ins and transparent communication.' },
              { step: '04', title: 'Review', desc: 'Present results, gather feedback, and iterate until you are fully satisfied.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="font-mono text-4xl font-bold mb-3" style={{ color: 'color-mix(in srgb, var(--accent) 30%, transparent)' }}>
                  {item.step}
                </div>
                <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--ink)' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="font-display text-2xl font-bold mb-4" style={{ color: 'var(--ink)' }}>Ready to get started?</p>
          <p className="mb-8" style={{ color: 'var(--ink-muted)' }}>Let's discuss how I can help your business.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-4">
            Work With Me <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

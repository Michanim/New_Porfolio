'use client';
import { useState } from 'react';
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { siteConfig } from '@/lib/config';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from('contacts').insert([
        { name: form.name, email: form.email, message: form.message, read: false },
      ]);
      if (error) throw error;
      toast.success('Message sent! I'll get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong. Please try emailing directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28">
      <div className="section-container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-16">
          <p className="section-label">Get In Touch</p>
          <h1 className="section-title mb-4">Contact Me</h1>
          <p className="section-subtitle">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="lg:col-span-2 space-y-6">
            <div className="card p-6 space-y-5">
              {[
                { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
                { icon: MapPin, label: 'Location', value: siteConfig.location, href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a key={label} href={href} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                    style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)' }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest mb-0.5" style={{ color: 'var(--ink-faint)' }}>{label}</p>
                    <p className="text-sm font-medium group-hover:text-[var(--accent)] transition-colors" style={{ color: 'var(--ink)' }}>{value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="card p-6">
              <p className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--accent)' }}>Social</p>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: siteConfig.socials.github, label: 'GitHub' },
                  { icon: Linkedin, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
                  { icon: Twitter, href: siteConfig.socials.twitter, label: 'Twitter' },
                ].map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:text-[var(--accent)]"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink-muted)' }}>
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <p className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>Response Time</p>
              <p className="font-display font-semibold text-lg" style={{ color: 'var(--ink)' }}>Within 24 hours</p>
              <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>Mon – Fri, 9am – 6pm GMT</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="card p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--ink)' }}>
                    Full Name <span style={{ color: 'var(--accent)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--surface-border)')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--ink)' }}>
                    Email Address <span style={{ color: 'var(--accent)' }}>*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--surface-border)')}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--ink)' }}>
                  Message <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or how I can help..."
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                  style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
                  onBlur={(e) => (e.target.style.borderColor = 'var(--surface-border)')}
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

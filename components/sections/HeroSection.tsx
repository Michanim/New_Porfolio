'use client';
import Link from 'next/link';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background decorations */}
      <div
        className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'var(--accent)' }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <motion.p
              custom={0} variants={fadeUp} initial="hidden" animate="show"
              className="text-xs font-mono uppercase tracking-widest mb-6"
              style={{ color: 'var(--accent)' }}
            >
              Available for new projects
            </motion.p>

            <motion.h1
              custom={1} variants={fadeUp} initial="hidden" animate="show"
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
              style={{ color: 'var(--ink)' }}
            >
              {siteConfig.name.split(' ')[0]}
              <br />
              <span style={{ color: 'var(--accent)' }}>{siteConfig.name.split(' ').slice(1).join(' ')}</span>
            </motion.h1>

            <motion.p
              custom={2} variants={fadeUp} initial="hidden" animate="show"
              className="text-lg font-medium mb-4"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteConfig.title}
            </motion.p>

            <motion.p
              custom={3} variants={fadeUp} initial="hidden" animate="show"
              className="text-base leading-relaxed mb-10 max-w-lg"
              style={{ color: 'var(--ink-muted)' }}
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              custom={4} variants={fadeUp} initial="hidden" animate="show"
              className="flex flex-wrap gap-4"
            >
              <Link href="/projects" className="btn-primary">
                View My Work <ArrowRight size={16} />
              </Link>
              <a href={siteConfig.cvUrl} download className="btn-outline">
                <Download size={16} /> Download CV
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              custom={5} variants={fadeUp} initial="hidden" animate="show"
              className="flex items-center gap-4 mt-10"
            >
              <span className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--ink-faint)' }}>
                Find me
              </span>
              <div className="h-px flex-1 max-w-[40px]" style={{ background: 'var(--surface-border)' }} />
              {[
                { icon: Github, href: siteConfig.socials.github },
                { icon: Linkedin, href: siteConfig.socials.linkedin },
                { icon: Twitter, href: siteConfig.socials.twitter },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:text-[var(--accent)]"
                  style={{
                    background: 'var(--surface-raised)',
                    border: '1px solid var(--surface-border)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div
                className="absolute inset-[-16px] rounded-full opacity-20"
                style={{ border: '2px dashed var(--accent)', animation: 'spin 20s linear infinite' }}
              />
              {/* Avatar placeholder */}
              <div
                className="w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden relative"
                style={{
                  background: 'linear-gradient(135deg, var(--surface-raised), var(--surface))',
                  border: '3px solid var(--surface-border)',
                  boxShadow: '0 32px 80px -16px rgba(0,0,0,0.2)',
                }}
              >
                {/* Replace this div with <Image> once you have a photo */}
                <div
                  className="w-full h-full flex flex-col items-center justify-center gap-2"
                  style={{ color: 'var(--ink-faint)' }}
                >
                  <div
                    className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-display font-bold"
                    style={{ background: 'var(--surface-border)', color: 'var(--accent)' }}
                  >
                    {siteConfig.name.charAt(0)}
                  </div>
                  <p className="text-xs font-mono mt-2" style={{ color: 'var(--ink-faint)' }}>
                    Add your photo
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="absolute -bottom-4 -left-8 px-4 py-3 rounded-2xl shadow-xl"
                style={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--surface-border)',
                }}
              >
                <p className="text-xs font-mono" style={{ color: 'var(--ink-faint)' }}>Open to work</p>
                <p className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>🇬🇭 Accra, Ghana</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="absolute -top-4 -right-4 px-4 py-3 rounded-2xl shadow-xl"
                style={{
                  background: 'var(--accent)',
                }}
              >
                <p className="text-xs font-mono text-white/80">Experience</p>
                <p className="text-sm font-bold text-white">5+ Years</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--ink-faint)' }}>Scroll</p>
        <div className="w-px h-12 relative overflow-hidden" style={{ background: 'var(--surface-border)' }}>
          <div
            className="absolute top-0 left-0 w-full bg-[var(--accent)]"
            style={{ height: '40%', animation: 'scrollPulse 2s ease-in-out infinite' }}
          />
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes scrollPulse {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}

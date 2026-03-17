import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { siteConfig, navItems } from '@/lib/config';

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--surface-border)', background: 'var(--surface-raised)' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display font-bold text-2xl" style={{ color: 'var(--ink)' }}>
              {siteConfig.name.split(' ')[0]}
              <span style={{ color: 'var(--accent)' }}>.</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed max-w-xs" style={{ color: 'var(--ink-muted)' }}>
              {siteConfig.tagline}
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--accent)' }}>
              Navigation
            </p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors duration-200 hover:text-[var(--accent)]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: 'var(--accent)' }}>
              Connect
            </p>
            <p className="text-sm mb-4" style={{ color: 'var(--ink-muted)' }}>
              {siteConfig.email}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Github, href: siteConfig.socials.github, label: 'GitHub' },
                { icon: Linkedin, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
                { icon: Twitter, href: siteConfig.socials.twitter, label: 'Twitter' },
                { icon: Mail, href: `mailto:${siteConfig.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:text-[var(--accent)]"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--surface-border)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs"
          style={{ borderTop: '1px solid var(--surface-border)', color: 'var(--ink-faint)' }}
        >
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js & Supabase</p>
        </div>
      </div>
    </footer>
  );
}

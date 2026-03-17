'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { navItems, siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'py-3 backdrop-blur-xl border-b'
            : 'py-5'
        )}
        style={{
          background: scrolled ? 'color-mix(in srgb, var(--surface) 85%, transparent)' : 'transparent',
          borderColor: scrolled ? 'var(--surface-border)' : 'transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display font-bold text-xl tracking-tight" style={{ color: 'var(--ink)' }}>
            {siteConfig.name.split(' ')[0]}
            <span style={{ color: 'var(--accent)' }}>.</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  pathname === item.href
                    ? 'text-white'
                    : 'hover:text-[var(--accent)]'
                )}
                style={{
                  background: pathname === item.href ? 'var(--accent)' : 'transparent',
                  color: pathname === item.href ? 'white' : 'var(--ink-muted)',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/contact" className="btn-primary hidden md:inline-flex text-sm py-2">
              Hire Me
            </Link>
            <button
              className="md:hidden p-2 rounded-lg"
              style={{ color: 'var(--ink-muted)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-300',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 backdrop-blur-xl"
          style={{ background: 'color-mix(in srgb, var(--surface) 95%, transparent)' }}
          onClick={() => setMobileOpen(false)}
        />
        <nav className="relative z-10 flex flex-col items-center justify-center h-full gap-6">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-3xl font-bold transition-colors duration-200 hover:text-[var(--accent)]"
              style={{
                color: pathname === item.href ? 'var(--accent)' : 'var(--ink)',
                animationDelay: `${i * 60}ms`,
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary mt-4">
            Hire Me
          </Link>
        </nav>
      </div>
    </>
  );
}

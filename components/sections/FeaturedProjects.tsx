'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { fallbackProjects } from '@/lib/config';

export function FeaturedProjects() {
  const featured = fallbackProjects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="section-label">Selected Work</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="section-title">Featured Projects</h2>
          <Link href="/projects" className="btn-outline text-sm">
            All Projects <ArrowRight size={14} />
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="card group flex flex-col"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden" style={{ background: 'var(--surface)' }}>
              {project.image_url && (
                <Image
                  src={project.image_url}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
                style={{ background: 'color-mix(in srgb, var(--accent) 90%, transparent)' }}>
                {project.live_url && project.live_url !== '#' && (
                  <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--accent)] hover:scale-110 transition-transform">
                    <ExternalLink size={16} />
                  </a>
                )}
                {project.github_url && project.github_url !== '#' && (
                  <a href={project.github_url} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--accent)] hover:scale-110 transition-transform">
                    <Github size={16} />
                  </a>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <span className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                {project.category}
              </span>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--ink)' }}>
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--ink-muted)' }}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech_stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-full text-xs font-mono"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink-muted)' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

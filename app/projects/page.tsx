'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ExternalLink, Github, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { fallbackProjects } from '@/lib/config';
import type { Project } from '@/types';

const categories = ['All', 'Data Analysis', 'AI Tools', 'Accounting', 'Advisory'];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from('projects')
      .select('*')
      .order('order_index')
      .then(({ data }) => {
        if (data && data.length > 0) setProjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = projects.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tech_stack.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-28">
      <div className="section-container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="section-label">Portfolio</p>
          <h1 className="section-title mb-4">My Projects</h1>
          <p className="section-subtitle">A collection of work spanning data analysis, AI tooling, financial systems, and business advisory.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: 'var(--ink-faint)' }} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm outline-none transition-all duration-200 focus:ring-2"
              style={{
                background: 'var(--surface-raised)',
                border: '1px solid var(--surface-border)',
                color: 'var(--ink)',
                '--tw-ring-color': 'var(--accent)',
              } as React.CSSProperties}
            />
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: activeCategory === cat ? 'var(--accent)' : 'var(--surface-raised)',
                  color: activeCategory === cat ? 'white' : 'var(--ink-muted)',
                  border: '1px solid',
                  borderColor: activeCategory === cat ? 'var(--accent)' : 'var(--surface-border)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project count */}
        <p className="text-sm mb-8" style={{ color: 'var(--ink-faint)' }}>
          Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                className="card group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden" style={{ background: 'var(--surface)' }}>
                  {project.image_url ? (
                    <Image src={project.image_url} alt={project.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      {project.category === 'Data Analysis' ? '📊' : project.category === 'AI Tools' ? '🤖' : '📋'}
                    </div>
                  )}
                  {/* Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3"
                    style={{ background: 'color-mix(in srgb, var(--accent) 90%, transparent)' }}>
                    {project.live_url && project.live_url !== '#' && (
                      <a href={project.live_url} target="_blank" rel="noopener noreferrer" aria-label="Live demo"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        style={{ color: 'var(--accent)' }}>
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.github_url && project.github_url !== '#' && (
                      <a href={project.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                        style={{ color: 'var(--accent)' }}>
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                  {project.featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-mono text-white"
                      style={{ background: 'var(--accent)' }}>Featured</span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-mono uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
                    {project.category}
                  </span>
                  <h2 className="font-display font-semibold text-lg mb-2" style={{ color: 'var(--ink)' }}>{project.title}</h2>
                  <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: 'var(--ink-muted)' }}>{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded-full text-xs font-mono"
                        style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink-muted)' }}>
                        {tech}
                      </span>
                    ))}
                    {project.tech_stack.length > 4 && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-mono" style={{ color: 'var(--ink-faint)' }}>
                        +{project.tech_stack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="font-display text-xl mb-2" style={{ color: 'var(--ink)' }}>No projects found</p>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { fallbackProjects } from '@/lib/config';
import type { Project } from '@/types';

const empty: Omit<Project, 'id' | 'created_at'> = {
  title: '', description: '', tech_stack: [], category: 'Data Analysis',
  featured: false, image_url: '', live_url: '', github_url: '', order_index: 0,
};

export default function AdminProjects() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin'); return; }
    });
    fetchProjects();
  }, [router]);

  const fetchProjects = async () => {
    const supabase = createClient();
    const { data } = await supabase.from('projects').select('*').order('order_index');
    setProjects(data && data.length > 0 ? data : fallbackProjects);
    setLoading(false);
  };

  const saveProject = async () => {
    if (!editing?.title || !editing?.description) { toast.error('Title and description required'); return; }
    setSaving(true);
    const supabase = createClient();
    if (isNew) {
      const { error } = await supabase.from('projects').insert([{ ...editing, tech_stack: editing.tech_stack || [] }]);
      if (error) { toast.error('Failed to create project'); } else { toast.success('Project created!'); }
    } else {
      const { error } = await supabase.from('projects').update(editing).eq('id', editing.id);
      if (error) { toast.error('Failed to update project'); } else { toast.success('Project updated!'); }
    }
    setSaving(false);
    setEditing(null);
    fetchProjects();
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    const supabase = createClient();
    await supabase.from('projects').delete().eq('id', id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
    toast.success('Project deleted');
  };

  return (
    <div className="min-h-screen pt-20 px-6 max-w-6xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/admin/dashboard" className="btn-outline p-2"><ArrowLeft size={18} /></Link>
          <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--ink)' }}>Projects</h1>
        </div>
        <button onClick={() => { setEditing({ ...empty }); setIsNew(true); }} className="btn-primary">
          <Plus size={16} /> Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* List */}
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="card p-5 flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold" style={{ color: 'var(--ink)' }}>{project.title}</p>
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: 'var(--accent)', color: 'white' }}>Featured</span>
                  )}
                </div>
                <p className="text-xs font-mono mb-2" style={{ color: 'var(--accent)' }}>{project.category}</p>
                <p className="text-sm line-clamp-2" style={{ color: 'var(--ink-muted)' }}>{project.description}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => { setEditing(project); setIsNew(false); }}
                  className="p-2 rounded-lg transition-colors hover:text-[var(--accent)]" style={{ color: 'var(--ink-muted)' }}>
                  <Pencil size={15} />
                </button>
                <button onClick={() => deleteProject(project.id)}
                  className="p-2 rounded-lg transition-colors hover:text-red-500" style={{ color: 'var(--ink-muted)' }}>
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Edit form */}
        {editing && (
          <div className="card p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl" style={{ color: 'var(--ink)' }}>
                {isNew ? 'New Project' : 'Edit Project'}
              </h2>
              <button onClick={() => setEditing(null)} style={{ color: 'var(--ink-muted)' }}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Title', key: 'title', type: 'text' },
                { label: 'Image URL', key: 'image_url', type: 'text' },
                { label: 'Live URL', key: 'live_url', type: 'text' },
                { label: 'GitHub URL', key: 'github_url', type: 'text' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--ink)' }}>{label}</label>
                  <input type={type} value={(editing as any)[key] || ''}
                    onChange={(e) => setEditing({ ...editing, [key]: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }} />
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--ink)' }}>Description</label>
                <textarea rows={3} value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl text-sm outline-none resize-none"
                  style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }} />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--ink)' }}>Category</label>
                <select value={editing.category || 'Data Analysis'} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
                  style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }}>
                  {['Data Analysis', 'AI Tools', 'Accounting', 'Advisory'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--ink)' }}>Tech Stack</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {(editing.tech_stack || []).map((t) => (
                    <span key={t} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs"
                      style={{ background: 'var(--surface-border)', color: 'var(--ink)' }}>
                      {t}
                      <button onClick={() => setEditing({ ...editing, tech_stack: editing.tech_stack?.filter((x) => x !== t) })}
                        className="hover:text-red-500 ml-1"><X size={10} /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={techInput} onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && techInput.trim()) { setEditing({ ...editing, tech_stack: [...(editing.tech_stack || []), techInput.trim()] }); setTechInput(''); } }}
                    placeholder="Add tech (press Enter)" className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
                    style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)', color: 'var(--ink)' }} />
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={editing.featured || false}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} className="w-4 h-4 accent-[var(--accent)]" />
                <span className="text-sm" style={{ color: 'var(--ink)' }}>Featured project</span>
              </label>

              <button onClick={saveProject} disabled={saving} className="btn-primary w-full justify-center py-3 disabled:opacity-60">
                <Check size={16} /> {saving ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

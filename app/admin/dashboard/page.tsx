'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { MessageSquare, FolderKanban, LogOut, BarChart3 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({ contacts: 0, unread: 0, projects: 0 });
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin'); return; }
      setUser(data.user);
    });
    // Fetch stats
    Promise.all([
      supabase.from('contacts').select('id, read'),
      supabase.from('projects').select('id'),
    ]).then(([contacts, projects]) => {
      const all = contacts.data || [];
      setStats({ contacts: all.length, unread: all.filter((c: any) => !c.read).length, projects: (projects.data || []).length });
    });
  }, [router]);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin');
  };

  return (
    <div className="min-h-screen pt-20 px-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>Admin Panel</p>
          <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--ink)' }}>Dashboard</h1>
          {user && <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{user.email}</p>}
        </div>
        <button onClick={handleLogout} className="btn-outline flex items-center gap-2 text-sm">
          <LogOut size={15} /> Sign Out
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Total Messages', value: stats.contacts, icon: MessageSquare, color: '#3b82f6' },
          { label: 'Unread Messages', value: stats.unread, icon: MessageSquare, color: 'var(--accent)' },
          { label: 'Projects', value: stats.projects, icon: FolderKanban, color: '#8b5cf6' },
        ].map((stat) => (
          <div key={stat.label} className="card p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: `color-mix(in srgb, ${stat.color} 15%, transparent)`, color: stat.color }}>
              <stat.icon size={22} />
            </div>
            <div>
              <p className="font-display font-bold text-3xl" style={{ color: 'var(--ink)' }}>{stat.value}</p>
              <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link href="/admin/messages" className="card p-8 flex items-center gap-4 group">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)' }}>
            <MessageSquare size={26} />
          </div>
          <div>
            <h2 className="font-display font-semibold text-xl" style={{ color: 'var(--ink)' }}>Contact Messages</h2>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>View and manage submissions</p>
          </div>
        </Link>
        <Link href="/admin/projects" className="card p-8 flex items-center gap-4 group">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: 'color-mix(in srgb, #8b5cf6 12%, transparent)', color: '#8b5cf6' }}>
            <FolderKanban size={26} />
          </div>
          <div>
            <h2 className="font-display font-semibold text-xl" style={{ color: 'var(--ink)' }}>Manage Projects</h2>
            <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>Add, edit, or delete projects</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

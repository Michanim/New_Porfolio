'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Mail, MailOpen, Trash2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import type { Contact } from '@/types';

export default function AdminMessages() {
  const router = useRouter();
  const [messages, setMessages] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Contact | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) { router.push('/admin'); return; }
    });
    fetchMessages();
  }, [router]);

  const fetchMessages = async () => {
    const supabase = createClient();
    const { data } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
    setMessages(data || []);
    setLoading(false);
  };

  const markRead = async (id: string) => {
    const supabase = createClient();
    await supabase.from('contacts').update({ read: true }).eq('id', id);
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, read: true } : m));
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    const supabase = createClient();
    await supabase.from('contacts').delete().eq('id', id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
    toast.success('Message deleted');
  };

  return (
    <div className="min-h-screen pt-20 px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard" className="btn-outline p-2"><ArrowLeft size={18} /></Link>
        <div>
          <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--ink)' }}>Messages</h1>
          <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>{messages.filter((m) => !m.read).length} unread</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* List */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-center py-12" style={{ color: 'var(--ink-muted)' }}>Loading...</div>
          ) : messages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-3xl mb-2">📭</p>
              <p style={{ color: 'var(--ink-muted)' }}>No messages yet</p>
            </div>
          ) : messages.map((msg) => (
            <div key={msg.id}
              onClick={() => { setSelected(msg); if (!msg.read) markRead(msg.id); }}
              className="card p-5 cursor-pointer flex items-start gap-4"
              style={{ borderColor: selected?.id === msg.id ? 'var(--accent)' : undefined }}>
              <div className="mt-1 flex-shrink-0" style={{ color: msg.read ? 'var(--ink-faint)' : 'var(--accent)' }}>
                {msg.read ? <MailOpen size={18} /> : <Mail size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm truncate" style={{ color: 'var(--ink)' }}>{msg.name}</p>
                  <p className="text-xs flex-shrink-0" style={{ color: 'var(--ink-faint)' }}>
                    {new Date(msg.created_at).toLocaleDateString()}
                  </p>
                </div>
                <p className="text-xs mb-1" style={{ color: 'var(--ink-muted)' }}>{msg.email}</p>
                <p className="text-sm truncate" style={{ color: 'var(--ink-muted)' }}>{msg.message}</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                className="flex-shrink-0 p-1.5 rounded-lg transition-colors hover:bg-red-50 hover:text-red-500"
                style={{ color: 'var(--ink-faint)' }}>
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        {/* Detail */}
        <div className="card p-8">
          {selected ? (
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display font-bold text-2xl" style={{ color: 'var(--ink)' }}>{selected.name}</h2>
                  <a href={`mailto:${selected.email}`} className="text-sm hover:underline" style={{ color: 'var(--accent)' }}>{selected.email}</a>
                </div>
                <p className="text-xs font-mono flex-shrink-0" style={{ color: 'var(--ink-faint)' }}>
                  {new Date(selected.created_at).toLocaleString()}
                </p>
              </div>
              <div className="p-5 rounded-xl" style={{ background: 'var(--surface)', border: '1px solid var(--surface-border)' }}>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--ink)' }}>{selected.message}</p>
              </div>
              <a href={`mailto:${selected.email}`} className="btn-primary mt-6 inline-flex">
                Reply via Email
              </a>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-4xl mb-3">💬</p>
              <p className="font-display font-semibold text-lg" style={{ color: 'var(--ink)' }}>Select a message</p>
              <p className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>Click any message to read it</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

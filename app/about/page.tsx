import type { Metadata } from 'next';
import { Download, MapPin, Mail } from 'lucide-react';
import { siteConfig, skills } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About',
  description: `Learn more about ${siteConfig.name} — ${siteConfig.title}`,
};

const techIcons = [
  { name: 'Python', emoji: '🐍' },
  { name: 'SQL', emoji: '🗄️' },
  { name: 'Power BI', emoji: '📊' },
  { name: 'Excel', emoji: '📗' },
  { name: 'QuickBooks', emoji: '🧾' },
  { name: 'Tableau', emoji: '📈' },
  { name: 'Notion', emoji: '📝' },
  { name: 'ChatGPT', emoji: '🤖' },
  { name: 'Xero', emoji: '💼' },
  { name: 'Pandas', emoji: '🐼' },
  { name: 'Google Sheets', emoji: '📊' },
  { name: 'FastAPI', emoji: '⚡' },
];

export default function AboutPage() {
  const technicalSkills = skills.filter((s) => s.category === 'technical');
  const softSkills = skills.filter((s) => s.category === 'soft');

  return (
    <div className="pt-28">
      <div className="section-container">
        {/* Header */}
        <div className="mb-16">
          <p className="section-label">Get to know me</p>
          <h1 className="section-title mb-4">About Me</h1>
          <p className="section-subtitle">{siteConfig.bio}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Info card */}
          <div className="space-y-6">
            <div className="card p-6">
              <div
                className="w-24 h-24 rounded-2xl flex items-center justify-center font-display text-4xl font-bold mb-5"
                style={{ background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)' }}
              >
                {siteConfig.name.charAt(0)}
              </div>
              <h2 className="font-display font-bold text-xl mb-1" style={{ color: 'var(--ink)' }}>{siteConfig.name}</h2>
              <p className="text-sm mb-4" style={{ color: 'var(--ink-muted)' }}>{siteConfig.title}</p>
              <div className="space-y-2 text-sm" style={{ color: 'var(--ink-muted)' }}>
                <div className="flex items-center gap-2">
                  <MapPin size={14} style={{ color: 'var(--accent)' }} />
                  {siteConfig.location}
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={14} style={{ color: 'var(--accent)' }} />
                  {siteConfig.email}
                </div>
              </div>
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--surface-border)' }}>
                <a href={siteConfig.cvUrl} download className="btn-primary w-full justify-center">
                  <Download size={15} /> Download CV
                </a>
              </div>
            </div>

            {/* Quick facts */}
            <div className="card p-6 space-y-4">
              <h3 className="font-display font-semibold" style={{ color: 'var(--ink)' }}>Quick Facts</h3>
              {[
                ['🎓', 'BSc Accounting & Finance'],
                ['💼', '5+ years professional experience'],
                ['🌍', 'Available for remote work'],
                ['🚀', 'ICAG member (pursuing)'],
              ].map(([icon, text]) => (
                <div key={text} className="flex items-start gap-3 text-sm" style={{ color: 'var(--ink-muted)' }}>
                  <span>{icon}</span><span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Skills */}
          <div className="lg:col-span-2 space-y-10">
            {/* Technical skills */}
            <div>
              <h3 className="font-display font-semibold text-xl mb-6" style={{ color: 'var(--ink)' }}>Technical Skills</h3>
              <div className="space-y-4">
                {technicalSkills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span style={{ color: 'var(--ink)' }}>{skill.name}</span>
                      <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--surface-border)' }}>
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%`, background: 'var(--accent)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft skills */}
            <div>
              <h3 className="font-display font-semibold text-xl mb-6" style={{ color: 'var(--ink)' }}>Soft Skills</h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <span key={skill.name}
                    className="px-4 py-2 rounded-full text-sm font-medium"
                    style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)', border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)' }}>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="font-display font-semibold text-xl mb-6" style={{ color: 'var(--ink)' }}>Tools & Technologies</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {techIcons.map((tool) => (
                  <div key={tool.name}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 hover:-translate-y-1 cursor-default"
                    style={{ background: 'var(--surface-raised)', border: '1px solid var(--surface-border)' }}>
                    <span className="text-2xl">{tool.emoji}</span>
                    <span className="text-xs text-center font-mono" style={{ color: 'var(--ink-muted)' }}>{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

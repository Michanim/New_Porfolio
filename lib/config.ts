import { NavItem, Project, Skill } from '@/types';

export const siteConfig = {
  name: 'Your Name',
  title: 'Accountant · Data Analyst · AI Advisor',
  tagline: 'Turning numbers into narratives, and data into decisions.',
  bio: `I'm a multidisciplinary professional with expertise in accounting, financial analysis, AI tooling, and SME advisory. 
  I help businesses make smarter decisions through clean data, modern tools, and strategic insight. 
  With a foundation in numbers and a passion for technology, I bridge the gap between finance and the future.`,
  email: 'hello@yourname.com',
  phone: '+233 XX XXX XXXX',
  location: 'Accra, Ghana',
  cvUrl: '/cv.pdf',
  socials: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: 'https://twitter.com/yourusername',
  },
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export const skills: Skill[] = [
  // Technical
  { name: 'Financial Accounting', level: 95, category: 'technical' },
  { name: 'Data Analysis', level: 90, category: 'technical' },
  { name: 'Python', level: 75, category: 'technical' },
  { name: 'SQL', level: 85, category: 'technical' },
  { name: 'Power BI', level: 80, category: 'technical' },
  { name: 'Excel / Sheets', level: 95, category: 'technical' },
  // Soft
  { name: 'Strategic Thinking', level: 90, category: 'soft' },
  { name: 'Communication', level: 88, category: 'soft' },
  { name: 'Problem Solving', level: 92, category: 'soft' },
  { name: 'Client Advisory', level: 87, category: 'soft' },
  // Tools
  { name: 'QuickBooks', level: 90, category: 'tool' },
  { name: 'Tableau', level: 78, category: 'tool' },
  { name: 'ChatGPT / AI Tools', level: 88, category: 'tool' },
  { name: 'Notion', level: 85, category: 'tool' },
  { name: 'Xero', level: 82, category: 'tool' },
];

export const services = [
  {
    icon: '📊',
    title: 'Financial Accounting',
    description:
      'Full-cycle accounting services including bookkeeping, financial statements, reconciliations, and compliance reporting for SMEs.',
    cta: 'Get clean books',
  },
  {
    icon: '🔍',
    title: 'Data Analysis & Reporting',
    description:
      'Transform raw data into actionable insights using Excel, Python, Power BI, and Tableau. Custom dashboards included.',
    cta: 'Explore insights',
  },
  {
    icon: '🤖',
    title: 'AI Advisory & Automation',
    description:
      'Integrate AI tools and automation into your business workflows to save time, cut costs, and scale efficiently.',
    cta: 'Adopt AI smartly',
  },
  {
    icon: '🏢',
    title: 'SME Business Advisory',
    description:
      'Strategic guidance for small and medium enterprises covering budgeting, forecasting, growth planning, and operational efficiency.',
    cta: 'Grow your business',
  },
  {
    icon: '📈',
    title: 'Investment & Financial Planning',
    description:
      'Personal and business financial planning: budgets, projections, cash flow management, and investment analysis.',
    cta: 'Plan your future',
  },
  {
    icon: '🧾',
    title: 'Tax Preparation & Compliance',
    description:
      'Accurate tax filing and compliance advisory to ensure you meet all obligations while minimising your tax burden legally.',
    cta: 'Stay compliant',
  },
];

export const fallbackProjects: Project[] = [
  {
    id: '1',
    title: 'SME Financial Dashboard',
    description:
      'An interactive Power BI dashboard for a retail SME tracking revenue, expenses, and KPIs in real time. Reduced reporting time by 70%.',
    tech_stack: ['Power BI', 'Excel', 'SQL', 'Python'],
    category: 'Data Analysis',
    featured: true,
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
    live_url: '#',
    github_url: '#',
    created_at: '2024-01-01',
    order_index: 1,
  },
  {
    id: '2',
    title: 'AI Expense Classifier',
    description:
      'Python-based tool that uses OpenAI to auto-categorise bank transactions and generate monthly expense reports in seconds.',
    tech_stack: ['Python', 'OpenAI API', 'Pandas', 'FastAPI'],
    category: 'AI Tools',
    featured: true,
    image_url: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&auto=format&fit=crop',
    live_url: '#',
    github_url: '#',
    created_at: '2024-02-01',
    order_index: 2,
  },
  {
    id: '3',
    title: 'Tax Compliance Tracker',
    description:
      'A Notion + Google Sheets system for tracking VAT submissions, PAYE deadlines, and compliance milestones for SME clients.',
    tech_stack: ['Google Sheets', 'Notion', 'Apps Script'],
    category: 'Accounting',
    featured: false,
    image_url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop',
    live_url: '#',
    github_url: '#',
    created_at: '2024-03-01',
    order_index: 3,
  },
  {
    id: '4',
    title: 'Sales Forecasting Model',
    description:
      'Built a time-series forecasting model in Python for a growing FMCG company, achieving 89% accuracy on 90-day projections.',
    tech_stack: ['Python', 'scikit-learn', 'Pandas', 'Matplotlib'],
    category: 'Data Analysis',
    featured: true,
    image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
    live_url: '#',
    github_url: '#',
    created_at: '2024-04-01',
    order_index: 4,
  },
];

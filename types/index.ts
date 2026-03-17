export interface Project {
  id: string;
  title: string;
  description: string;
  tech_stack: string[];
  image_url?: string;
  live_url?: string;
  github_url?: string;
  category: string;
  featured: boolean;
  created_at: string;
  order_index: number;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  read: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  order_index: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'technical' | 'soft' | 'tool';
}

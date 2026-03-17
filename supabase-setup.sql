-- ============================================================
-- PORTFOLIO SUPABASE SETUP SCRIPT
-- Run this in your Supabase SQL Editor
-- ============================================================

-- 1. CONTACTS TABLE
CREATE TABLE IF NOT EXISTS contacts (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  message     TEXT NOT NULL,
  read        BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS projects (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title        TEXT NOT NULL,
  description  TEXT NOT NULL,
  tech_stack   TEXT[] DEFAULT '{}',
  category     TEXT NOT NULL DEFAULT 'Data Analysis',
  featured     BOOLEAN DEFAULT FALSE,
  image_url    TEXT,
  live_url     TEXT,
  github_url   TEXT,
  order_index  INTEGER DEFAULT 0,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- CONTACTS: anyone can insert (contact form), only authenticated admin can read/update/delete
CREATE POLICY "Allow public inserts on contacts"
  ON contacts FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow authenticated reads on contacts"
  ON contacts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated updates on contacts"
  ON contacts FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated deletes on contacts"
  ON contacts FOR DELETE
  TO authenticated
  USING (true);

-- PROJECTS: anyone can read, only authenticated admin can write
CREATE POLICY "Allow public reads on projects"
  ON projects FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow authenticated inserts on projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated updates on projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated deletes on projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- ============================================================
-- SEED SAMPLE PROJECTS (optional — delete if not needed)
-- ============================================================

INSERT INTO projects (title, description, tech_stack, category, featured, image_url, order_index) VALUES
(
  'SME Financial Dashboard',
  'An interactive Power BI dashboard for a retail SME tracking revenue, expenses, and KPIs in real time. Reduced reporting time by 70%.',
  ARRAY['Power BI', 'Excel', 'SQL', 'Python'],
  'Data Analysis', TRUE,
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
  1
),
(
  'AI Expense Classifier',
  'Python-based tool using OpenAI to auto-categorise bank transactions and generate monthly expense reports in seconds.',
  ARRAY['Python', 'OpenAI API', 'Pandas', 'FastAPI'],
  'AI Tools', TRUE,
  'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&auto=format&fit=crop',
  2
),
(
  'Tax Compliance Tracker',
  'A Notion + Google Sheets system for tracking VAT submissions, PAYE deadlines, and compliance milestones for SME clients.',
  ARRAY['Google Sheets', 'Notion', 'Apps Script'],
  'Accounting', FALSE,
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop',
  3
),
(
  'Sales Forecasting Model',
  'Built a time-series forecasting model in Python for a growing FMCG company, achieving 89% accuracy on 90-day projections.',
  ARRAY['Python', 'scikit-learn', 'Pandas', 'Matplotlib'],
  'Data Analysis', TRUE,
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
  4
);

-- ============================================================
-- DONE! Now create an admin user in Supabase Auth:
--   Dashboard → Authentication → Users → Add User
--   Use the email/password from your .env.local
-- ============================================================

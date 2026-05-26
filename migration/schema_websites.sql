-- ============================================================
-- G&G Arcade Website Schema
-- Project: hjxzbicsjzyzalwilmlj (G&G Arcade Website Dev Backend)
-- Serves: ggarcadeai.com (business) + aiarcade.vip (community)
-- Created: 2026-05-12
-- ============================================================

-- ============================================================
-- SHARED: Newsletter Subscribers
-- ============================================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  source TEXT DEFAULT 'website', -- 'ggarcadeai' | 'aiarcade' | 'dewey'
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert newsletter" ON newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read newsletter" ON newsletter_subscribers FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================
-- COMMUNITY SITE: aiarcade.vip
-- ============================================================

-- Emulation & Frontend Guides
CREATE TABLE IF NOT EXISTS guides (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL, -- 'emulator' | 'frontend' | 'hardware'
  platform TEXT, -- 'MAME', 'RetroArch', 'LaunchBox', etc.
  difficulty_max INT DEFAULT 3, -- highest difficulty tier available (1-3)
  description TEXT,
  cover_image_url TEXT,
  youtube_url TEXT,
  youtube_title TEXT,
  tags TEXT[], -- e.g. ['arcade', 'fighting', 'cabinet']
  published BOOLEAN DEFAULT false,
  featured BOOLEAN DEFAULT false,
  view_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE guides ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read published guides" ON guides FOR SELECT USING (published = true);
CREATE POLICY "Admin manage guides" ON guides FOR ALL USING (auth.role() = 'authenticated');

-- Guide Sections (Beginner / Intermediate / Advanced)
CREATE TABLE IF NOT EXISTS guide_sections (
  id BIGSERIAL PRIMARY KEY,
  guide_id BIGINT NOT NULL REFERENCES guides(id) ON DELETE CASCADE,
  difficulty_level INT NOT NULL CHECK (difficulty_level IN (1, 2, 3)), -- 1=Beginner, 2=Intermediate, 3=Advanced
  title TEXT NOT NULL,
  content TEXT NOT NULL, -- Markdown content
  youtube_url TEXT, -- section-specific video
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE guide_sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read guide sections" ON guide_sections FOR SELECT USING (true);
CREATE POLICY "Admin manage sections" ON guide_sections FOR ALL USING (auth.role() = 'authenticated');

-- Vendor / Community Links Directory
CREATE TABLE IF NOT EXISTS community_links (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- 'vendor' | 'tool' | 'community' | 'resource'
  subcategory TEXT, -- 'encoders' | 'buttons' | 'artwork' | 'software' | etc.
  logo_url TEXT,
  featured BOOLEAN DEFAULT false,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE community_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read community links" ON community_links FOR SELECT USING (true);
CREATE POLICY "Admin manage links" ON community_links FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================
-- BUSINESS SITE: ggarcadeai.com
-- ============================================================

-- Quote Requests (primary lead capture)
CREATE TABLE IF NOT EXISTS quote_requests (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  cabinet_type TEXT, -- '2player' | '4player' | 'not_sure'
  budget_range TEXT, -- '$3000-$5000' | '$5000-$8000' | '$8000+'
  project_details TEXT,
  financing_interest BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'new', -- 'new' | 'contacted' | 'quoted' | 'won' | 'lost'
  source TEXT DEFAULT 'quote_form', -- 'quote_form' | 'dewey' | 'contact'
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert quotes" ON quote_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read quotes" ON quote_requests FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admin update quotes" ON quote_requests FOR UPDATE USING (auth.role() = 'authenticated');

-- Orders (post-quote, when client commits)
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  cabinet_type TEXT,
  cabinet_specs JSONB, -- detailed config from configurator
  total_amount NUMERIC(10,2),
  deposit_amount NUMERIC(10,2),
  financing_provider TEXT, -- 'coach' | 'stripe' | 'other'
  financing_ref TEXT, -- external reference from Coach
  payment_status TEXT DEFAULT 'pending', -- 'pending' | 'deposit_paid' | 'paid' | 'refunded'
  order_status TEXT DEFAULT 'pending', -- 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'shipped'
  estimated_completion DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin manage orders" ON orders FOR ALL USING (auth.role() = 'authenticated');

-- Order Build Stages (9-stage progress tracker)
CREATE TABLE IF NOT EXISTS order_stages (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  stage_name TEXT NOT NULL, -- e.g. 'Order Confirmed', 'Parts Ordered', etc.
  stage_number INT NOT NULL, -- 1-9
  status TEXT DEFAULT 'pending', -- 'pending' | 'in_progress' | 'complete'
  notes TEXT,
  photo_url TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE order_stages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin manage stages" ON order_stages FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================
-- SHARED: Dewey Chat System
-- ============================================================

-- Chat Sessions (one per visitor)
CREATE TABLE IF NOT EXISTS chat_sessions (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT UNIQUE NOT NULL,
  site TEXT NOT NULL, -- 'ggarcadeai' | 'aiarcade'
  visitor_name TEXT,
  visitor_email TEXT,
  interest_level TEXT DEFAULT 'browsing', -- 'browsing' | 'interested' | 'serious' | 'ready_to_buy'
  status TEXT DEFAULT 'active', -- 'active' | 'handed_off' | 'owner_active' | 'closed'
  handoff_requested BOOLEAN DEFAULT false,
  handoff_reason TEXT,
  owner_notes TEXT,
  last_message_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert sessions" ON chat_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update own session" ON chat_sessions FOR UPDATE USING (true);
CREATE POLICY "Admin read sessions" ON chat_sessions FOR SELECT USING (auth.role() = 'authenticated');

-- Chat Messages
CREATE TABLE IF NOT EXISTS chat_messages (
  id BIGSERIAL PRIMARY KEY,
  session_id TEXT NOT NULL REFERENCES chat_sessions(session_id) ON DELETE CASCADE,
  role TEXT NOT NULL, -- 'user' | 'assistant' | 'owner'
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public insert messages" ON chat_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin read messages" ON chat_messages FOR SELECT USING (auth.role() = 'authenticated');

-- Blog Posts (shared, used on both sites)
CREATE TABLE IF NOT EXISTS blog_posts (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  cover_image_url TEXT,
  site TEXT DEFAULT 'ggarcadeai', -- 'ggarcadeai' | 'aiarcade' | 'both'
  status TEXT DEFAULT 'draft', -- 'draft' | 'published'
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read published posts" ON blog_posts FOR SELECT USING (status = 'published');
CREATE POLICY "Admin manage posts" ON blog_posts FOR ALL USING (auth.role() = 'authenticated');

-- ============================================================
-- INDEXES for performance
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_guides_slug ON guides(slug);
CREATE INDEX IF NOT EXISTS idx_guides_category ON guides(category);
CREATE INDEX IF NOT EXISTS idx_guides_published ON guides(published);
CREATE INDEX IF NOT EXISTS idx_guide_sections_guide_id ON guide_sections(guide_id);
CREATE INDEX IF NOT EXISTS idx_community_links_category ON community_links(category);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON quote_requests(status);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_session_id ON chat_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_site ON blog_posts(site);

-- ============================================================
-- SEED: Initial community link categories (vendors you work with)
-- ============================================================
INSERT INTO community_links (name, url, description, category, subcategory, featured, sort_order) VALUES
  ('Ultimarc', 'https://www.ultimarc.com', 'The gold standard for arcade encoders. I-PAC, J-PAC, and more. Essential hardware for any serious arcade build.', 'vendor', 'encoders', true, 1),
  ('RetroArch', 'https://www.retroarch.com', 'The most powerful multi-system emulator frontend. Free and open source.', 'tool', 'software', true, 2),
  ('MAME', 'https://www.mamedev.org', 'Multiple Arcade Machine Emulator — the gold standard for authentic arcade preservation.', 'tool', 'software', true, 3),
  ('LaunchBox', 'https://www.launchbox-app.com', 'Premium game launcher and metadata scraper. The best frontend for organized game libraries.', 'tool', 'software', true, 4),
  ('LEDBlinky', 'https://www.ledblinky.net', 'Industry-standard software for controlling arcade button lighting. Works with most LED-capable encoders.', 'tool', 'software', true, 5),
  ('Sanwa Denshi', 'https://www.sanwa.co.jp', 'Japanese arcade parts manufacturer. The most authentic joystick and button components available.', 'vendor', 'controls', true, 6)
ON CONFLICT DO NOTHING;

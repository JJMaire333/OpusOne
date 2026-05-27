-- Opus One Core Database Schema (Supabase PostgreSQL)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES (Users/Agency Owners)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  agency_name TEXT,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'manager', -- 'manager' or 'client'
  credits INTEGER DEFAULT 5000,
  stripe_customer_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. CLIENTS (Targets/Brands)
CREATE TABLE public.clients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES public.profiles(id) NOT NULL,
  name TEXT NOT NULL,
  sector TEXT,
  target_audience TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for Clients
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own clients" ON public.clients FOR ALL USING (auth.uid() = owner_id);

-- 3. CAMPAIGNS & ASSETS (Forge Hub output)
CREATE TABLE public.assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE,
  owner_id UUID REFERENCES public.profiles(id) NOT NULL,
  title TEXT NOT NULL,
  body_copy TEXT,
  image_url TEXT,
  video_url TEXT,
  type TEXT DEFAULT 'image',
  status TEXT DEFAULT 'draft',
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for Assets
ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own assets" ON public.assets FOR ALL USING (auth.uid() = owner_id);

-- 4. LEADS (Acquisition Matrix)
CREATE TABLE public.leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES public.profiles(id) NOT NULL,
  segment TEXT DEFAULT 'enterprise', -- 'enterprise' or 'creator'
  name TEXT NOT NULL,
  sector TEXT,
  stage TEXT DEFAULT 'Outreach',
  probability INTEGER DEFAULT 50,
  intel TEXT,
  friday_status TEXT,
  contact TEXT,
  email TEXT,
  phone TEXT,
  hq TEXT,
  gatekeeper TEXT,
  mandate TEXT,
  vulnerability TEXT,
  last_action TEXT,
  gambit TEXT,
  contract_status TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for Leads
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own leads" ON public.leads FOR ALL USING (auth.uid() = owner_id);

-- Secure Trigger to auto-create Profile on Signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, tier, credits)
  VALUES (new.id, 'pro', 5000);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger definition
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- RPC Function for Stripe Webhook to increment credits
CREATE OR REPLACE FUNCTION public.increment_credits(user_id UUID, amount INTEGER)
RETURNS void AS $$
BEGIN
  UPDATE public.profiles
  SET credits = COALESCE(credits, 0) + amount
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. STORAGE BUCKETS (Cloud Asset Storage)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('opus_assets', 'opus_assets', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Security Policies for opus_assets bucket
CREATE POLICY "Public Access" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'opus_assets');

CREATE POLICY "Authenticated users can upload assets" 
ON storage.objects FOR INSERT 
WITH CHECK (
  bucket_id = 'opus_assets' 
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Users can manage their own assets"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'opus_assets' 
  AND auth.uid() = owner
);

CREATE POLICY "Users can delete their own assets"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'opus_assets' 
  AND auth.uid() = owner
);

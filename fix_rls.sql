-- Supabase RLS Fix for Opus One
-- Drops the flawed FOR ALL policies and replaces them with explicit policies.

-- Fix Profiles Table
CREATE POLICY "Enable insert for own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Fix Clients Table
DROP POLICY IF EXISTS "Users can manage their own clients" ON public.clients;

CREATE POLICY "Enable insert for authenticated users only" 
ON public.clients FOR INSERT 
WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Enable read access for own clients" 
ON public.clients FOR SELECT 
USING (auth.uid() = owner_id);

CREATE POLICY "Enable update for own clients" 
ON public.clients FOR UPDATE 
USING (auth.uid() = owner_id);

CREATE POLICY "Enable delete for own clients" 
ON public.clients FOR DELETE 
USING (auth.uid() = owner_id);

-- Fix Assets Table
DROP POLICY IF EXISTS "Users can manage their own assets" ON public.assets;

CREATE POLICY "Enable insert for authenticated users only" 
ON public.assets FOR INSERT 
WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Enable read access for own assets" 
ON public.assets FOR SELECT 
USING (auth.uid() = owner_id);

CREATE POLICY "Enable update for own assets" 
ON public.assets FOR UPDATE 
USING (auth.uid() = owner_id);

CREATE POLICY "Enable delete for own assets" 
ON public.assets FOR DELETE 
USING (auth.uid() = owner_id);

import { NextResponse } from 'next/server'
import { createClient, createServiceRoleClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const { email, password, role } = await req.json()
    const supabase = await createClient()
    const serviceRoleClient = createServiceRoleClient()

    // 1. Sign up the user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { role },
        emailRedirectTo: `${new URL(req.url).origin}/auth/callback`,
      },
    })

    if (error) throw error

    // 2. If user is created, insert into profiles table using service role client
    // Note: User might not be fully "created" if email confirmation is on, 
    // but we can still attempt to create the profile record or use a trigger in Supabase.
    // The prompt specifically asked to insert it immediately after signUp.
    if (data.user) {
      const { error: profileError } = await serviceRoleClient
        .from('profiles')
        .insert({
          id: data.user.id,
          role: role,
        })

      if (profileError) {
        console.error('Profile creation error:', profileError)
        // We don't necessarily want to fail registration if profile insert fails
        // but it's good to know.
      }
    }

    return NextResponse.json({ 
      message: 'Please check your email to verify your account before signing in.' 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}

/**
 * SQL for Supabase Editor:
 * 
 * create table profiles (
 *   id uuid references auth.users on delete cascade,
 *   role text,
 *   created_at timestamp default now(),
 *   primary key (id)
 * );
 * 
 * alter table profiles enable row level security;
 * 
 * create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
 * create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);
 */

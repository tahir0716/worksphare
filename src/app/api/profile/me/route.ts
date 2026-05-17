import { NextResponse } from 'next/server';
import { createClient, getUser } from '@/lib/supabase/server';

export async function GET() {
  const user = await getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ...user, profile });
}
/**
 * Note: Full relational data (skills, work history, etc.) should be 
 * migrated to Supabase tables and queried using .select('*, skills(*)') 
 * once the schema is set up in Supabase.
 */

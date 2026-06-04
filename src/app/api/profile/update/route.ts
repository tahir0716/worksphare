import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { profile_data, onboarding_completed, role } = body

    // We strictly ONLY update these fields. We ignore any other fields
    // to protect platform metrics like level, rating, ecosystem_score, etc.
    const updates: any = {}
    
    if (role !== undefined) {
      updates.role = role
    }
    
    if (profile_data !== undefined) {
      // Basic validation: ensure it's an object
      if (typeof profile_data === 'object' && !Array.isArray(profile_data) && profile_data !== null) {
        updates.profile_data = profile_data
      } else {
        return NextResponse.json({ error: 'Invalid profile_data format' }, { status: 400 })
      }
    }

    if (onboarding_completed !== undefined) {
      updates.onboarding_completed = !!onboarding_completed
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No valid fields provided' }, { status: 400 })
    }

    const payloadToSave = {
      id: user.id,
      ...updates
    }

    const { data, error } = await supabase
      .from('profiles')
      .upsert(payloadToSave, { onConflict: 'id' })
      .select()

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true, profile: data[0] })
  } catch (error: any) {
    console.error('Profile update error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

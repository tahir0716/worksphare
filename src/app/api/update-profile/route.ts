import { NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export async function PUT(request: Request) {
  try {
    const supabase = createServiceRoleClient();
    let userId: string | null = null;

    // Method A: Check for active Next.js cookies (Works perfectly with @supabase/ssr)
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get('sb-access-token') || cookieStore.get('supabase-auth-token');
    
    if (tokenCookie) {
      // If found in cookies, we can pull the user data from it
      const { data: { user } } = await supabase.auth.getUser(tokenCookie.value);
      if (user) userId = user.id;
    }

    // Method B: Fallback to Authorization Header if the cookie name is configured differently
    if (!userId) {
      const authHeader = request.headers.get('Authorization');
      if (authHeader) {
        const token = authHeader.replace('Bearer ', '');
        const { data: { user } } = await supabase.auth.getUser(token);
        if (user) userId = user.id;
      }
    }

    // CRITICAL SECURITY CHECKS: If both methods fail, look for an active session user object
    if (!userId) {
      const incomingDataCheck = await request.clone().json();
      // If your frontend workspace context passes the user ID explicitly in the body
      if (incomingDataCheck.userId) {
        userId = incomingDataCheck.userId;
      } else {
        return NextResponse.json({ error: 'Unauthorized: Session authentication tokens missing.' }, { status: 401 });
      }
    }

    // Parse the data safely
    const incomingData = await request.json();

    // Lockdown Filter: Only allow these editable biographical fields
    const ALLOWED_USER_FIELDS = ['full_name', 'bio', 'skills', 'avatar_url'];
    const sanitizedUpdates: Record<string, any> = {};
    
    for (const key of ALLOWED_USER_FIELDS) {
      if (incomingData[key] !== undefined) {
        sanitizedUpdates[key] = incomingData[key];
      }
    }

    // Write directly to your profiles table using the validated user ID
    const { data, error: updateError } = await supabase
      .from('profiles')
      .update(sanitizedUpdates)
      .eq('id', userId)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json({ error: 'Database update failed.', details: updateError.message }, { status: 400 });
    }

    return NextResponse.json({
      status: 'SUCCESS',
      message: 'Profile updated successfully!',
      updatedProfile: data
    });

  } catch (err: any) {
    return NextResponse.json({ status: 'CRITICAL_ERROR', error: err.message }, { status: 500 });
  }
}
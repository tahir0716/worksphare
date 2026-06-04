import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({
        status: 'CONFIGURATION_ERROR',
        message: 'Supabase environment keys are missing or unreadable inside .env.local.'
      }, { status: 500 });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      return NextResponse.json({
        status: 'DATABASE_ERROR',
        message: 'Could not authenticate query connection handshake with Supabase cloud server.',
        error: error.message
      }, { status: 400 });
    }

    return NextResponse.json({
      status: 'ONLINE',
      message: 'Antigravity core connection channel is fully operational!',
      targetInstance: supabaseUrl,
      timestamp: new Date().toISOString()
    });

  } catch (err: any) {
    return NextResponse.json({
      status: 'CRITICAL_FAILURE',
      message: 'An unhandled exception occurred during backend health diagnosis.',
      error: err.message
    }, { status: 500 });
  }
}
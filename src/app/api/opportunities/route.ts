import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('opportunities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    // Fallback if table doesn't exist yet during development
    console.error("Supabase Error:", error);
    return NextResponse.json([]);
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { 
      title, 
      description, 
      type, 
      specializationRequired, 
      experienceLevelRequired, 
      budgetDisplay, 
      attachedImageUrl 
    } = body;

    const { data, error } = await supabase
      .from('opportunities')
      .insert([
        {
          client_id: user.id,
          title,
          description,
          type,
          specialization_required: specializationRequired,
          experience_level_required: experienceLevelRequired,
          budget_display: budgetDisplay,
          attached_image_url: attachedImageUrl,
        }
      ])
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data[0], { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

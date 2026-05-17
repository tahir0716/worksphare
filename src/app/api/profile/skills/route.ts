

import { NextResponse } from 'next/server';


export async function POST(req: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { skillId, level } = await req.json();

    const userSkill = await prisma.userSkill.create({
      data: {
        userId: session.user.id,
        skillId,
        level,
      },
    });

    return NextResponse.json(userSkill, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
